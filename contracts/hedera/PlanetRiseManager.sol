// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title PlanetRiseManager
 * @dev Hedera Smart Contract Service (HSCS) contract for PlanetRise business logic
 *
 * This contract manages the business logic for:
 * - Carbon project verification and tracking
 * - Retirement verification and SBT issuance
 * - GameFi mechanics (planet growth, achievements)
 * - Guild management and competition
 * - Anti-double-booking enforcement
 *
 * Designed to work with Hedera Token Service (HTS) tokens
 */

interface CarbonProject {
    string projectId;           // Registry project ID
    string registry;            // Carbon registry name
    uint256 totalIssued;        // Total credits issued
    uint256 availableCredits;   // Available for retirement
    uint256[] serialNumbers;    // Registry serial numbers
    bool verified;              // Verification status
    uint256 vintage;            // Vintage year
    string methodology;         // Approved methodology
    string ipfsCid;             // Project metadata CID
    uint256 createdAt;          // Creation timestamp
}

interface RetirementRecord {
    bytes32 retirementId;       // Unique retirement identifier
    address retiree;             // Who retired the carbon
    string projectId;           // Source project ID
    uint256 amount;             // Amount retired (kg CO2e)
    uint256[] serialNumbers;    // Specific serials retired
    string dedication;          // Optional dedication
    string purpose;             // Retirement purpose
    string sbtCid;              // SBT metadata CID
    bytes32 hcsMessageId;       // HCS message ID for audit
    uint256 retirementDate;     // When retired
    bool verified;              // Verification status
}

interface Guild {
    string guildId;             // Guild identifier
    string name;                // Guild name
    address owner;              // Guild owner
    uint256 totalCO2ERetired;   // Total CO2e retired by guild
    uint256 memberCount;        // Number of members
    uint256 contributionPoints; // Total contribution points
    uint256 createdAt;          // Creation timestamp
    bool active;                // Guild status
}

interface PlanetState {
    uint256 totalCO2ERetired;   // Total CO2e retired globally
    uint256 health;             // Planet health (0-100)
    uint256 treeCount;          // Total trees grown
    uint256 achievementLevel;   // Current achievement level
    uint256 lastUpdated;        // Last state update
}

contract PlanetRiseManager is Ownable, Pausable, ReentrancyGuard {

    // ========== STATE VARIABLES ==========

    // Hedera token addresses (HTS tokens)
    address public immutable co2eToken;
    address public immutable retireSBT;

    // Counters
    uint256 private _projectCounter;
    uint256 private _retirementCounter;
    uint256 private _guildCounter;

    // Storage mappings
    mapping(string => CarbonProject) public carbonProjects;
    mapping(bytes32 => RetirementRecord) public retirementRecords;
    mapping(string => Guild) public guilds;
    mapping(address => string) public userGuilds;
    mapping(uint256 => string) public projectIdByIndex;
    mapping(string => bool) public usedSerialNumbers;

    // Planet state
    PlanetState public planetState;

    // Events
    event CarbonProjectRegistered(
        string indexed projectId,
        string registry,
        uint256 totalIssued,
        string ipfsCid
    );

    event CarbonRetired(
        bytes32 indexed retirementId,
        address indexed retiree,
        string indexed projectId,
        uint256 amount,
        bytes32 hcsMessageId
    );

    event SBTIssued(
        bytes32 indexed retirementId,
        address indexed retiree,
        uint256 tokenId,
        string sbtCid
    );

    event GuildCreated(
        string indexed guildId,
        string name,
        address indexed owner
    );

    event GuildJoined(
        string indexed guildId,
        address indexed member
    );

    event PlanetUpdated(
        uint256 totalCO2ERetired,
        uint256 health,
        uint256 treeCount
    );

    event ProjectVerificationUpdated(
        string indexed projectId,
        bool verified
    );

    // ========== MODIFIERS ==========

    modifier validProject(string memory projectId) {
        require(bytes(carbonProjects[projectId].projectId).length > 0, "PlanetRise: Project not found");
        _;
    }

    modifier validRetirement(bytes32 retirementId) {
        require(bytes32(0) != retirementId, "PlanetRise: Invalid retirement ID");
        require(retirementRecords[retirementId].retiree != address(0), "PlanetRise: Retirement not found");
        _;
    }

    modifier validGuild(string memory guildId) {
        require(guilds[guildId].active, "PlanetRise: Guild not found or inactive");
        _;
    }

    modifier onlyTreasury() {
        // This would be set to the treasury address
        require(msg.sender == 0x0000000000000000000000000000000000000000, "PlanetRise: Only treasury");
        _;
    }

    // ========== CONSTRUCTOR ==========

    constructor(address _co2eToken, address _retireSBT) {
        require(_co2eToken != address(0), "PlanetRise: Invalid CO2E token address");
        require(_retireSBT != address(0), "PlanetRise: Invalid RetireSBT address");

        co2eToken = _co2eToken;
        retireSBT = _retireSBT;

        // Initialize planet state
        planetState = PlanetState({
            totalCO2ERetired: 0,
            health: 50,
            treeCount: 0,
            achievementLevel: 1,
            lastUpdated: block.timestamp
        });
    }

    // ========== PROJECT MANAGEMENT ==========

    /**
     * @dev Register a new carbon project
     */
    function registerCarbonProject(
        string memory projectId,
        string memory registry,
        uint256 totalIssued,
        uint256[] memory serialNumbers,
        uint256 vintage,
        string memory methodology,
        string memory ipfsCid
    ) external onlyOwner returns (bool) {
        require(bytes(carbonProjects[projectId].projectId).length == 0, "PlanetRise: Project already exists");
        require(serialNumbers.length == totalIssued, "PlanetRise: Serial count mismatch");
        require(totalIssued > 0, "PlanetRise: Invalid amount");
        require(bytes(ipfsCid).length > 0, "PlanetRise: IPFS CID required");

        // Mark serial numbers as used
        for (uint256 i = 0; i < serialNumbers.length; i++) {
            require(!usedSerialNumbers[serialNumbers[i]], "PlanetRise: Serial number already used");
            usedSerialNumbers[serialNumbers[i]] = true;
        }

        carbonProjects[projectId] = CarbonProject({
            projectId: projectId,
            registry: registry,
            totalIssued: totalIssued,
            availableCredits: totalIssued,
            serialNumbers: serialNumbers,
            verified: false,
            vintage: vintage,
            methodology: methodology,
            ipfsCid: ipfsCid,
            createdAt: block.timestamp
        });

        projectIdByIndex[_projectCounter.current()] = projectId;
        _projectCounter.increment();

        emit CarbonProjectRegistered(projectId, registry, totalIssued, ipfsCid);

        return true;
    }

    /**
     * @dev Verify a carbon project (after external verification)
     */
    function verifyCarbonProject(string memory projectId, bool verified)
        external
        onlyOwner
        validProject(projectId)
        returns (bool)
    {
        carbonProjects[projectId].verified = verified;
        emit ProjectVerificationUpdated(projectId, verified);
        return true;
    }

    /**
     * @dev Update available credits for a project (after retirements)
     */
    function updateAvailableCredits(string memory projectId, uint256 amount)
        external
        onlyTreasury
        validProject(projectId)
        returns (bool)
    {
        require(carbonProjects[projectId].availableCredits >= amount, "PlanetRise: Insufficient credits");
        carbonProjects[projectId].availableCredits -= amount;
        return true;
    }

    // ========== CARBON RETIREMENT ==========

    /**
     * @dev Retire carbon credits and issue SBT
     */
    function retireCarbonCredits(
        string memory projectId,
        uint256 amount,
        uint256[] memory serialNumbers,
        string memory dedication,
        string memory purpose,
        bytes32 hcsMessageId
    ) external nonReentrant whenNotPaused validProject(projectId) returns (bytes32) {
        require(amount > 0, "PlanetRise: Amount must be positive");
        require(serialNumbers.length == amount, "PlanetRise: Serial count mismatch");
        require(carbonProjects[projectId].verified, "PlanetRise: Project not verified");
        require(carbonProjects[projectId].availableCredits >= amount, "PlanetRise: Insufficient available credits");

        // Generate unique retirement ID
        bytes32 retirementId = keccak256(
            abi.encodePacked(
                msg.sender,
                projectId,
                amount,
                block.timestamp,
                block.difficulty
            )
        );

        // Check if serial numbers are valid and available
        for (uint256 i = 0; i < serialNumbers.length; i++) {
            require(usedSerialNumbers[serialNumbers[i]], "PlanetRise: Invalid serial number");
            // Additional validation to ensure serial belongs to project
            bool serialBelongsToProject = false;
            for (uint256 j = 0; j < carbonProjects[projectId].serialNumbers.length; j++) {
                if (carbonProjects[projectId].serialNumbers[j] == serialNumbers[i]) {
                    serialBelongsToProject = true;
                    break;
                }
            }
            require(serialBelongsToProject, "PlanetRise: Serial not from this project");
        }

        // Mark serials as used (prevent double-booking)
        for (uint256 i = 0; i < serialNumbers.length; i++) {
            usedSerialNumbers[serialNumbers[i]] = false;
        }

        // Update project available credits
        carbonProjects[projectId].availableCredits -= amount;

        // Create retirement record
        retirementRecords[retirementId] = RetirementRecord({
            retirementId: retirementId,
            retiree: msg.sender,
            projectId: projectId,
            amount: amount,
            serialNumbers: serialNumbers,
            dedication: dedication,
            purpose: purpose,
            sbtCid: "", // Will be filled after SBT minting
            hcsMessageId: hcsMessageId,
            retirementDate: block.timestamp,
            verified: false
        });

        // Update planet state
        _updatePlanetState(amount);

        // Update guild stats if user is in a guild
        string memory userGuildId = userGuilds[msg.sender];
        if (bytes(userGuildId).length > 0) {
            _updateGuildStats(userGuildId, amount);
        }

        _retirementCounter.increment();

        emit CarbonRetired(retirementId, msg.sender, projectId, amount, hcsMessageId);

        return retirementId;
    }

    /**
     * @dev Record SBT issuance for a retirement
     */
    function recordSBTIssuance(
        bytes32 retirementId,
        string memory sbtCid
    ) external onlyTreasury validRetirement(retirementId) returns (bool) {
        retirementRecords[retirementId].sbtCid = sbtCid;
        retirementRecords[retirementId].verified = true;

        emit SBTIssued(retirementId, retirementRecords[retirementId].retiree, 0, sbtCid);

        return true;
    }

    // ========== GUILD MANAGEMENT ==========

    /**
     * @dev Create a new guild
     */
    function createGuild(
        string memory guildId,
        string memory name
    ) external whenNotPaused returns (bool) {
        require(bytes(guildId).length > 0, "PlanetRise: Guild ID required");
        require(bytes(name).length > 0, "PlanetRise: Guild name required");
        require(!guilds[guildId].active, "PlanetRise: Guild already exists");

        guilds[guildId] = Guild({
            guildId: guildId,
            name: name,
            owner: msg.sender,
            totalCO2ERetired: 0,
            memberCount: 1,
            contributionPoints: 0,
            createdAt: block.timestamp,
            active: true
        });

        userGuilds[msg.sender] = guildId;

        _guildCounter.increment();

        emit GuildCreated(guildId, name, msg.sender);
        emit GuildJoined(guildId, msg.sender);

        return true;
    }

    /**
     * @dev Join a guild
     */
    function joinGuild(string memory guildId) external whenNotPaused validGuild(guildId) returns (bool) {
        require(bytes(userGuilds[msg.sender]).length == 0, "PlanetRise: Already in a guild");
        require(guilds[guildId].owner != msg.sender, "PlanetRise: Cannot join own guild");

        userGuilds[msg.sender] = guildId;
        guilds[guildId].memberCount++;

        emit GuildJoined(guildId, msg.sender);

        return true;
    }

    /**
     * @dev Leave current guild
     */
    function leaveGuild() external whenNotPaused returns (bool) {
        string memory currentGuildId = userGuilds[msg.sender];
        require(bytes(currentGuildId).length > 0, "PlanetRise: Not in a guild");
        require(guilds[currentGuildId].owner != msg.sender, "PlanetRise: Owner cannot leave guild");

        userGuilds[msg.sender] = "";
        guilds[currentGuildId].memberCount--;

        return true;
    }

    // ========== VIEW FUNCTIONS ==========

    /**
     * @dev Get project information
     */
    function getCarbonProject(string memory projectId)
        external
        view
        returns (CarbonProject memory)
    {
        return carbonProjects[projectId];
    }

    /**
     * @dev Get retirement information
     */
    function getRetirementRecord(bytes32 retirementId)
        external
        view
        returns (RetirementRecord memory)
    {
        return retirementRecords[retirementId];
    }

    /**
     * @dev Get guild information
     */
    function getGuild(string memory guildId)
        external
        view
        returns (Guild memory)
    {
        return guilds[guildId];
    }

    /**
     * @dev Get user's guild
     */
    function getUserGuild(address user) external view returns (string memory) {
        return userGuilds[user];
    }

    /**
     * @dev Get total number of projects
     */
    function getTotalProjects() external view returns (uint256) {
        return _projectCounter.current();
    }

    /**
     * @dev Get total number of retirements
     */
    function getTotalRetirements() external view returns (uint256) {
        return _retirementCounter.current();
    }

    /**
     * @dev Get total number of guilds
     */
    function getTotalGuilds() external view returns (uint256) {
        return _guildCounter.current();
    }

    /**
     * @dev Check if serial number is used
     */
    function isSerialNumberUsed(uint256 serial) external view returns (bool) {
        return usedSerialNumbers[serial];
    }

    // ========== INTERNAL FUNCTIONS ==========

    /**
     * @dev Update planet state after retirement
     */
    function _updatePlanetState(uint256 amountRetired) internal {
        // Update total CO2e retired
        planetState.totalCO2ERetired += amountRetired;

        // Calculate planet health improvement
        uint256 healthIncrease = (amountRetired * 100) / 1000; // 0.1% per 1000kg
        planetState.health = (planetState.health + healthIncrease > 100) ? 100 : planetState.health + healthIncrease;

        // Calculate tree growth (1 tree per 1000kg)
        uint256 newTrees = amountRetired / 1000;
        planetState.treeCount += newTrees;

        // Update achievement level
        if (planetState.totalCO2ERetired > 1000000) { // 1M kg = 1000 tonnes
            planetState.achievementLevel = 5; // Earth Guardian
        } else if (planetState.totalCO2ERetired > 500000) {
            planetState.achievementLevel = 4; // Climate Hero
        } else if (planetState.totalCO2ERetired > 100000) {
            planetState.achievementLevel = 3; // Planet Protector
        } else if (planetState.totalCO2ERetired > 50000) {
            planetState.achievementLevel = 2; // Climate Champion
        } else if (planetState.totalCO2ERetired > 1000) {
            planetState.achievementLevel = 1; // First Steps
        }

        planetState.lastUpdated = block.timestamp;

        emit PlanetUpdated(
            planetState.totalCO2ERetired,
            planetState.health,
            planetState.treeCount
        );
    }

    /**
     * @dev Update guild statistics after retirement
     */
    function _updateGuildStats(string memory guildId, uint256 amountRetired) internal {
        guilds[guildId].totalCO2ERetired += amountRetired;
        guilds[guildId].contributionPoints += amountRetired / 100; // 1 point per 100kg
    }

    /**
     * @dev Pause contract (emergency only)
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @dev Unpause contract
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    /**
     * @dev Emergency function to update contract addresses
     */
    function updateTokenAddresses(address newCo2eToken, address newRetireSBT)
        external
        onlyOwner
    {
        require(newCo2eToken != address(0), "PlanetRise: Invalid CO2E token address");
        require(newRetireSBT != address(0), "PlanetRise: Invalid RetireSBT address");
        // Note: Immutable variables cannot be updated after deployment
        // This function would need to be removed or implemented differently
    }

    /**
     * @dev Emergency function to recover tokens sent to contract
     */
    function emergencyTokenRecovery(address token, uint256 amount)
        external
        onlyOwner
    {
        // This would need token transfer functionality
        // Implementation depends on the specific token interface
    }

    /**
     * @dev Get contract version
     */
    function version() external pure returns (string memory) {
        return "1.0.0";
    }
}