// SPDX-License-Identifier: MIT
pragma solidity ^0.8.21;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "../interfaces/ICarbonRegistry.sol";

/**
 * @title RetireSBT
 * @dev Soulbound Token (NFT) representing carbon retirement receipts
 *
 * Key Features:
 * - Soulbound (non-transferable)
 * - Retirement tracking and verification
 * - HCS integration for audit trail
 * - GameFi integration for planet growth
 * - Achievement and badge system
 */
contract RetireSBT is ERC721, ERC721URIStorage, AccessControl, Pausable, ReentrancyGuard {

    // ========== ROLES ==========

    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    bytes32 public constant PAUSER_ROLE = keccak256("PAUSER_ROLE");
    bytes32 public constant VERIFIER_ROLE = keccak256("VERIFIER_ROLE");

    // ========== STATE VARIABLES ==========

    // Token information
    string public constant TOKEN_NAME = "PlanetRise Carbon Retirement Certificate";
    string public constant TOKEN_SYMBOL = "SBT-CO2";

    // Token ID counter
    uint256 private _tokenIdCounter;

    // Retirement tracking
    struct RetirementInfo {
        address retiree;                    // Who retired the carbon
        uint256 amount;                     // Amount of CO2e retired (kg)
        string projectIds;                  // Source project IDs
        bytes retirementId;                 // Unique retirement identifier
        uint256 retirementDate;             // When retirement occurred
        string dedication;                  // Optional dedication message
        string purpose;                     // Purpose of retirement
    }

    // GameFi tracking
    struct GameFiInfo {
        uint256 planetGrowthPoints;         // Planet growth contributed
        uint256 treesUnlocked;              // Trees unlocked on planet
        string[] badges;                    // Achievement badges earned
        string guildId;                     // Guild contributed to (if any)
        uint256 guildContributionPoints;    // Points contributed to guild
    }

    // Verification tracking
    struct VerificationInfo {
        bytes32 hcsMessageId;               // HCS message ID for audit trail
        bytes32 verificationHash;           // Cryptographic hash of retirement
        string[] attestations;              // IPFS hashes of supporting documents
        bool verified;                      // Verification status
        uint256 verificationDate;           // When verified
    }

    // Mapping from token ID to retirement info
    mapping(uint256 => RetirementInfo) public retirementInfo;

    // Mapping from token ID to GameFi info
    mapping(uint256 => GameFiInfo) public gameFiInfo;

    // Mapping from token ID to verification info
    mapping(uint256 => VerificationInfo) public verificationInfo;

    // Mapping from retirement ID to token ID
    mapping(bytes => uint256) public retirementIdToTokenId;

    // Address to tokens mapping (for wallet view)
    mapping(address => uint256[]) public addressToTokens;

    // Guild statistics
    mapping(string => uint256) public guildTotalContributions;
    mapping(string => uint256) public guildMemberCount;

    // Events
    event RetirementCertificateMinted(
        address indexed retiree,
        uint256 indexed tokenId,
        bytes indexed retirementId,
        uint256 amount,
        string projectIds
    );

    event PlanetGrowthAwarded(
        uint256 indexed tokenId,
        uint256 growthPoints,
        uint256 treesUnlocked
    );

    event BadgeAwarded(
        uint256 indexed tokenId,
        string badge
    );

    event GuildContribution(
        uint256 indexed tokenId,
        string indexed guildId,
        uint256 contributionPoints
    );

    event VerificationComplete(
        uint256 indexed tokenId,
        bytes32 indexed hcsMessageId,
        bytes32 verificationHash
    );

    // ========== MODIFIERS ==========

    modifier validRetirementId(bytes calldata retirementId) {
        require(retirementId.length > 0, "RetireSBT: Empty retirement ID");
        require(
            retirementIdToTokenId[retirementId] == 0,
            "RetireSBT: Retirement ID already used"
        );
        _;
    }

    modifier onlyTokenOwner(uint256 tokenId) {
        require(
            ownerOf(tokenId) == msg.sender,
            "RetireSBT: Not token owner"
        );
        _;
    }

    // ========== CONSTRUCTOR ==========

    constructor() ERC721(TOKEN_NAME, TOKEN_SYMBOL) {
        _tokenIdCounter = 1;

        // Setup roles
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
        _grantRole(PAUSER_ROLE, msg.sender);
        _grantRole(VERIFIER_ROLE, msg.sender);
    }

    // ========== MINTING FUNCTIONS ==========

    /**
     * @dev Mint a retirement certificate NFT
     * @param to Address to receive the SBT
     * @param amount Amount of CO2e retired
     * @param projectIds Source project IDs
     * @param retirementId Unique retirement identifier
     * @param dedication Optional dedication message
     * @param purpose Purpose of retirement
     * @param tokenURI IPFS URI for metadata
     */
    function mintRetirementCertificate(
        address to,
        uint256 amount,
        string calldata projectIds,
        bytes calldata retirementId,
        string calldata dedication,
        string calldata purpose,
        string calldata tokenURI
    )
        external
        nonReentrant
        onlyRole(MINTER_ROLE)
        validRetirementId(retirementId)
        returns (uint256)
    {
        require(to != address(0), "RetireSBT: Invalid recipient");
        require(amount > 0, "RetireSBT: Amount must be positive");
        require(bytes(projectIds).length > 0, "RetireSBT: Empty project IDs");

        uint256 tokenId = _tokenIdCounter;

        // Store retirement info
        retirementInfo[tokenId] = RetirementInfo({
            retiree: to,
            amount: amount,
            projectIds: projectIds,
            retirementId: retirementId,
            retirementDate: block.timestamp,
            dedication: dedication,
            purpose: purpose
        });

        // Map retirement ID to token ID
        retirementIdToTokenId[retirementId] = tokenId;

        // Add to address tokens
        addressToTokens[to].push(tokenId);

        // Mint token
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, tokenURI);

        emit RetirementCertificateMinted(to, tokenId, retirementId, amount, projectIds);

        return tokenId;
    }

    // ========== GAMEFI FUNCTIONS ==========

    /**
     * @dev Award planet growth for retirement
     */
    function awardPlanetGrowth(
        uint256 tokenId,
        uint256 growthPoints,
        uint256 treesUnlocked
    ) external onlyRole(MINTER_ROLE) {
        require(_exists(tokenId), "RetireSBT: Token does not exist");

        gameFiInfo[tokenId].planetGrowthPoints = growthPoints;
        gameFiInfo[tokenId].treesUnlocked = treesUnlocked;

        emit PlanetGrowthAwarded(tokenId, growthPoints, treesUnlocked);
    }

    /**
     * @dev Award badge to token holder
     */
    function awardBadge(uint256 tokenId, string calldata badge)
        external
        onlyRole(MINTER_ROLE)
    {
        require(_exists(tokenId), "RetireSBT: Token does not exist");

        // Check if badge already awarded
        string[] storage badges = gameFiInfo[tokenId].badges;
        for (uint256 i = 0; i < badges.length; i++) {
            if (keccak256(bytes(badges[i])) == keccak256(bytes(badge))) {
                return; // Badge already awarded
            }
        }

        gameFiInfo[tokenId].badges.push(badge);

        emit BadgeAwarded(tokenId, badge);
    }

    /**
     * @dev Add guild contribution
     */
    function addGuildContribution(
        uint256 tokenId,
        string calldata guildId,
        uint256 contributionPoints
    ) external onlyRole(MINTER_ROLE) {
        require(_exists(tokenId), "RetireSBT: Token does not exist");
        require(bytes(guildId).length > 0, "RetireSBT: Empty guild ID");

        gameFiInfo[tokenId].guildId = guildId;
        gameFiInfo[tokenId].guildContributionPoints = contributionPoints;

        // Update guild statistics
        guildTotalContributions[guildId] += contributionPoints;
        if (guildMemberCount[guildId] == 0) {
            guildMemberCount[guildId] = 1;
        }

        emit GuildContribution(tokenId, guildId, contributionPoints);
    }

    // ========== VERIFICATION FUNCTIONS ==========

    /**
     * @dev Complete verification with HCS integration
     */
    function completeVerification(
        uint256 tokenId,
        bytes32 hcsMessageId,
        bytes32 verificationHash,
        string[] calldata attestations
    ) external onlyRole(VERIFIER_ROLE) {
        require(_exists(tokenId), "RetireSBT: Token does not exist");

        verificationInfo[tokenId] = VerificationInfo({
            hcsMessageId: hcsMessageId,
            verificationHash: verificationHash,
            attestations: attestations,
            verified: true,
            verificationDate: block.timestamp
        });

        emit VerificationComplete(tokenId, hcsMessageId, verificationHash);
    }

    // ========== VIEW FUNCTIONS ==========

    /**
     * @dev Get retirement info for a token
     */
    function getRetirementInfo(uint256 tokenId)
        external
        view
        returns (RetirementInfo memory)
    {
        require(_exists(tokenId), "RetireSBT: Token does not exist");
        return retirementInfo[tokenId];
    }

    /**
     * @dev Get GameFi info for a token
     */
    function getGameFiInfo(uint256 tokenId)
        external
        view
        returns (GameFiInfo memory)
    {
        require(_exists(tokenId), "RetireSBT: Token does not exist");
        return gameFiInfo[tokenId];
    }

    /**
     * @dev Get verification info for a token
     */
    function getVerificationInfo(uint256 tokenId)
        external
        view
        returns (VerificationInfo memory)
    {
        require(_exists(tokenId), "RetireSBT: Token does not exist");
        return verificationInfo[tokenId];
    }

    /**
     * @dev Get all tokens for an address
     */
    function getTokensForAddress(address user)
        external
        view
        returns (uint256[] memory)
    {
        return addressToTokens[user];
    }

    /**
     * @dev Get token count for an address
     */
    function getTokenCountForAddress(address user) external view returns (uint256) {
        return addressToTokens[user].length;
    }

    /**
     * @dev Get guild statistics
     */
    function getGuildStats(string calldata guildId)
        external
        view
        returns (uint256 totalContributions, uint256 memberCount)
    {
        return (guildTotalContributions[guildId], guildMemberCount[guildId]);
    }

    /**
     * @dev Check if retirement ID is used
     */
    function isRetirementIdUsed(bytes calldata retirementId) external view returns (bool) {
        return retirementIdToTokenId[retirementId] != 0;
    }

    /**
     * @dev Get total retired CO2e across all tokens
     */
    function getTotalRetiredCO2() external view returns (uint256) {
        uint256 total = 0;
        for (uint256 i = 1; i < _tokenIdCounter; i++) {
            if (_exists(i)) {
                total += retirementInfo[i].amount;
            }
        }
        return total;
    }

    // ========== OVERRIDES ==========

    /**
     * @dev Override transfer functions to make tokens soulbound
     */
    function transferFrom(
        address from,
        address to,
        uint256 tokenId
    ) public virtual override {
        revert("RetireSBT: Soulbound token - cannot transfer");
    }

    /**
     * @dev Override safeTransferFrom to make tokens soulbound
     */
    function safeTransferFrom(
        address from,
        address to,
        uint256 tokenId
    ) public virtual override {
        revert("RetireSBT: Soulbound token - cannot transfer");
    }

    /**
     * @dev Override safeTransferFrom to make tokens soulbound
     */
    function safeTransferFrom(
        address from,
        address to,
        uint256 tokenId,
        bytes memory _data
    ) public virtual override {
        revert("RetireSBT: Soulbound token - cannot transfer");
    }

    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 tokenId,
        uint256 batchSize
    ) internal override {
        require(
            from == address(0) || to == address(0),
            "RetireSBT: Soulbound token - cannot transfer"
        );
        super._beforeTokenTransfer(from, to, tokenId, batchSize);
    }

    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }

    function _burn(uint256 tokenId)
        internal
        override(ERC721, ERC721URIStorage)
    {
        // Clear mappings
        delete retirementInfo[tokenId];
        delete gameFiInfo[tokenId];
        delete verificationInfo[tokenId];

        bytes memory retirementId = retirementInfo[tokenId].retirementId;
        if (retirementId.length > 0) {
            delete retirementIdToTokenId[retirementId];
        }

        super._burn(tokenId);
    }
}