// SPDX-License-Identifier: MIT
pragma solidity ^0.8.21;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "../interfaces/ICarbonRegistry.sol";

/**
 * @title CO2EToken
 * @dev ERC20 token representing tokenized carbon credits
 * Each token represents 1 kg of CO2e
 *
 * Key Features:
 * - Pausable transfers for emergencies
 * - Role-based access control
 * - Registry integration for verification
 * - Serial number tracking for anti-double-counting
 */
contract CO2EToken is ERC20, ERC20Pausable, AccessControl, ReentrancyGuard {

    // ========== ROLES ==========

    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    bytes32 public constant PAUSER_ROLE = keccak256("PAUSER_ROLE");
    bytes32 public constant BURNER_ROLE = keccak256("BURNER_ROLE");
    bytes32 public constant REGISTRY_ROLE = keccak256("REGISTRY_ROLE");

    // ========== STATE VARIABLES ==========

    // Carbon registry interface
    ICarbonRegistry public carbonRegistry;

    // Token information
    string public constant TOKEN_NAME = "PlanetRise Carbon Credit";
    string public constant TOKEN_SYMBOL = "CO2E";
    uint8 public constant DECIMALS = 0; // Whole tokens only

    // Treasury address (holds initial supply)
    address public immutable treasuryAddress;

    // Registry mapping for verification
    mapping(uint256 => string) public serialToRegistryId;
    mapping(string => bool) public registryIdUsed;
    mapping(uint256 => bool) public serialBurned;

    // Batch tracking
    struct BatchInfo {
        string batchId;
        uint256 totalAmount;
        string registryId;
        uint256[] serialNumbers;
        uint256 createdAt;
        bool active;
    }

    mapping(string => BatchInfo) public batches;
    string[] public batchIds;

    // Events
    event CarbonMinted(
        address indexed to,
        uint256 amount,
        string registryId,
        uint256[] serialNumbers,
        string batchId
    );

    event CarbonBurned(
        address indexed burner,
        uint256 amount,
        uint256[] serialNumbers,
        bytes indexed retirementId
    );

    event BatchCreated(
        string indexed batchId,
        string registryId,
        uint256 amount,
        uint256 serialCount
    );

    event RegistryUpdated(
        address indexed oldRegistry,
        address indexed newRegistry
    );

    // ========== MODIFIERS ==========

    modifier onlyTreasury() {
        require(msg.sender == treasuryAddress, "CO2EToken: Only treasury");
        _;
    }

    modifier validSerials(uint256[] calldata serialNumbers) {
        require(serialNumbers.length > 0, "CO2EToken: No serials provided");
        for (uint256 i = 0; i < serialNumbers.length; i++) {
            require(!serialBurned[serialNumbers[i]], "CO2EToken: Serial already burned");
        }
        _;
    }

    modifier validRegistry(string calldata registryId) {
        require(bytes(registryId).length > 0, "CO2EToken: Empty registry ID");
        require(!registryIdUsed[registryId], "CO2EToken: Registry ID already used");
        _;
    }

    // ========== CONSTRUCTOR ==========

    constructor(
        address _treasuryAddress,
        address _carbonRegistry,
        uint256 initialSupply
    ) ERC20(TOKEN_NAME, TOKEN_SYMBOL) {
        require(_treasuryAddress != address(0), "CO2EToken: Invalid treasury");
        require(_carbonRegistry != address(0), "CO2EToken: Invalid registry");

        treasuryAddress = _treasuryAddress;
        carbonRegistry = ICarbonRegistry(_carbonRegistry);

        // Setup roles
        _grantRole(DEFAULT_ADMIN_ROLE, _treasuryAddress);
        _grantRole(MINTER_ROLE, _treasuryAddress);
        _grantRole(PAUSER_ROLE, _treasuryAddress);
        _grantRole(BURNER_ROLE, _treasuryAddress);
        _grantRole(REGISTRY_ROLE, _treasuryAddress);

        // Mint initial supply to treasury (if any)
        if (initialSupply > 0) {
            _mint(_treasuryAddress, initialSupply);
        }
    }

    // ========== MINTING FUNCTIONS ==========

    /**
     * @dev Mint tokens based on verified carbon credits
     * @param to Address to receive tokens
     * @param amount Amount of tokens to mint
     * @param registryId Registry project ID
     * @param serialNumbers Serial numbers backing these tokens
     * @param batchId Batch identifier
     */
    function mintCarbonCredits(
        address to,
        uint256 amount,
        string calldata registryId,
        uint256[] calldata serialNumbers,
        string calldata batchId
    )
        external
        nonReentrant
        onlyRole(MINTER_ROLE)
        validRegistry(registryId)
        returns (bool)
    {
        require(to != address(0), "CO2EToken: Invalid recipient");
        require(amount > 0, "CO2EToken: Amount must be positive");
        require(serialNumbers.length == amount, "CO2EToken: Serial count mismatch");
        require(bytes(batchId).length > 0, "CO2EToken: Empty batch ID");
        require(!batches[batchId].active, "CO2EToken: Batch already exists");

        // Verify with registry if available
        if (address(carbonRegistry) != address(0)) {
            require(
                carbonRegistry.verifyCarbonCredits(registryId, amount, serialNumbers),
                "CO2EToken: Registry verification failed"
            );
        }

        // Mark registry ID as used
        registryIdUsed[registryId] = true;

        // Map serial numbers
        for (uint256 i = 0; i < serialNumbers.length; i++) {
            serialToRegistryId[serialNumbers[i]] = registryId;
        }

        // Create batch
        batches[batchId] = BatchInfo({
            batchId: batchId,
            totalAmount: amount,
            registryId: registryId,
            serialNumbers: serialNumbers,
            createdAt: block.timestamp,
            active: true
        });

        batchIds.push(batchId);

        // Mint tokens
        _mint(to, amount);

        emit CarbonMinted(to, amount, registryId, serialNumbers, batchId);
        emit BatchCreated(batchId, registryId, amount, serialNumbers.length);

        return true;
    }

    /**
     * @dev Batch mint multiple carbon credit batches
     */
    function batchMintCarbonCredits(
        address to,
        uint256[] calldata amounts,
        string[] calldata registryIds,
        uint256[][] calldata serialNumbersArray,
        string[] calldata batchIds
    ) external onlyRole(MINTER_ROLE) returns (bool) {
        require(
            amounts.length == registryIds.length &&
            amounts.length == serialNumbersArray.length &&
            amounts.length == batchIds.length,
            "CO2EToken: Array length mismatch"
        );

        for (uint256 i = 0; i < amounts.length; i++) {
            mintCarbonCredits(
                to,
                amounts[i],
                registryIds[i],
                serialNumbersArray[i],
                batchIds[i]
            );
        }

        return true;
    }

    // ========== BURNING FUNCTIONS ==========

    /**
     * @dev Burn tokens for carbon retirement
     * @param amount Amount to burn
     * @param serialNumbers Serial numbers to burn
     * @param retirementId Unique retirement identifier
     */
    function burnCarbonCredits(
        uint256 amount,
        uint256[] calldata serialNumbers,
        bytes calldata retirementId
    )
        external
        nonReentrant
        validSerials(serialNumbers)
        returns (bool)
    {
        require(amount > 0, "CO2EToken: Amount must be positive");
        require(serialNumbers.length == amount, "CO2EToken: Serial count mismatch");
        require(balanceOf(msg.sender) >= amount, "CO2EToken: Insufficient balance");

        // Mark serials as burned
        for (uint256 i = 0; i < serialNumbers.length; i++) {
            serialBurned[serialNumbers[i]] = true;
        }

        // Burn tokens
        _burn(msg.sender, amount);

        emit CarbonBurned(msg.sender, amount, serialNumbers, retirementId);

        return true;
    }

    // ========== VIEW FUNCTIONS ==========

    /**
     * @dev Get batch information
     */
    function getBatchInfo(string calldata batchId)
        external
        view
        returns (BatchInfo memory)
    {
        return batches[batchId];
    }

    /**
     * @dev Get all batch IDs
     */
    function getAllBatchIds() external view returns (string[] memory) {
        return batchIds;
    }

    /**
     * @dev Get registry ID for a serial number
     */
    function getRegistryIdForSerial(uint256 serial)
        external
        view
        returns (string memory)
    {
        return serialToRegistryId[serial];
    }

    /**
     * @dev Check if serial is burned
     */
    function isSerialBurned(uint256 serial) external view returns (bool) {
        return serialBurned[serial];
    }

    /**
     * @dev Get total active supply (excludes burned serials)
     */
    function getActiveSupply() external view returns (uint256) {
        return totalSupply();
    }

    /**
     * @dev Get carbon credit details for an address
     */
    function getCarbonDetails(address account)
        external
        view
        returns (
            uint256 balance,
            string[] memory registryIds,
            uint256[] memory activeSerials
        )
    {
        balance = balanceOf(account);
        // This would require additional tracking structures
        // Simplified for initial implementation
        return (balance, new string[](0), new uint256[](0));
    }

    // ========== ADMIN FUNCTIONS ==========

    /**
     * @dev Update carbon registry
     */
    function updateCarbonRegistry(address newRegistry)
        external
        onlyRole(DEFAULT_ADMIN_ROLE)
    {
        require(newRegistry != address(0), "CO2EToken: Invalid registry");

        address oldRegistry = address(carbonRegistry);
        carbonRegistry = ICarbonRegistry(newRegistry);

        emit RegistryUpdated(oldRegistry, newRegistry);
    }

    /**
     * @dev Pause token transfers
     */
    function pause() external onlyRole(PAUSER_ROLE) {
        _pause();
    }

    /**
     * @dev Unpause token transfers
     */
    function unpause() external onlyRole(PAUSER_ROLE) {
        _unpause();
    }

    /**
     * @dev Emergency function to recover tokens sent to contract
     */
    function emergencyRecovery(address token, uint256 amount)
        external
        onlyRole(DEFAULT_ADMIN_ROLE)
    {
        require(token != address(this), "CO2EToken: Cannot recover own tokens");

        if (token == address(0)) {
            // Recover native tokens
            payable(msg.sender).transfer(amount);
        } else {
            // Recover ERC20 tokens
            IERC20(token).transfer(msg.sender, amount);
        }
    }

    // ========== OVERRIDES ==========

    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal override(ERC20, ERC20Pausable) {
        super._beforeTokenTransfer(from, to, amount);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC20, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }

    // Receive function for native token recovery
    receive() external payable {}
}