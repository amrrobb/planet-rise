// SPDX-License-Identifier: MIT
pragma solidity ^0.8.21;

/**
 * @title ICarbonRegistry
 * @dev Interface for carbon registry verification
 *
 * This interface defines the standard for verifying carbon credits
 * against official carbon registries like Verra, Gold Standard, etc.
 */
interface ICarbonRegistry {

    // ========== STRUCTS ==========

    struct RegistryProject {
        string registryId;         // Registry project ID
        string name;               // Project name
        string methodology;        // Approved methodology
        string status;             // Project status
        uint256 vintage;           // Vintage year
        uint256 totalIssued;       // Total credits issued
        uint256 currentAvailable;  // Currently available credits
        bool verified;             // Verification status
    }

    struct VerificationResult {
        bool valid;                // Whether verification passed
        string reason;             // Reason for failure (if any)
        uint256 amount;            // Verified amount
        string[] serials;          // Verified serial numbers
    }

    // ========== EVENTS ==========

    event ProjectVerified(
        string indexed registryId,
        bool valid,
        uint256 amount
    );

    event SerialNumbersVerified(
        string indexed registryId,
        uint256[] serialNumbers,
        bool valid
    );

    // ========== FUNCTIONS ==========

    /**
     * @dev Verify carbon credits against registry
     * @param registryId Registry project ID
     * @param amount Amount to verify
     * @param serialNumbers Serial numbers to verify
     * @return Whether verification passed
     */
    function verifyCarbonCredits(
        string calldata registryId,
        uint256 amount,
        uint256[] calldata serialNumbers
    ) external returns (bool);

    /**
     * @dev Get detailed verification result
     * @param registryId Registry project ID
     * @param amount Amount to verify
     * @param serialNumbers Serial numbers to verify
     * @return Detailed verification result
     */
    function getVerificationResult(
        string calldata registryId,
        uint256 amount,
        uint256[] calldata serialNumbers
    ) external returns (VerificationResult memory);

    /**
     * @dev Get project information from registry
     * @param registryId Registry project ID
     * @return Project information
     */
    function getProjectInfo(string calldata registryId)
        external
        view
        returns (RegistryProject memory);

    /**
     * @dev Check if project is verified and active
     * @param registryId Registry project ID
     * @return Whether project is valid
     */
    function isValidProject(string calldata registryId) external view returns (bool);

    /**
     * @dev Check if serial numbers are valid and available
     * @param serialNumbers Serial numbers to check
     * @return Whether serials are valid
     */
    function areValidSerialNumbers(uint256[] calldata serialNumbers)
        external
        view
        returns (bool);

    /**
     * @dev Get available serial numbers for a project
     * @param registryId Registry project ID
     * @param limit Maximum number to return
     * @return Array of available serial numbers
     */
    function getAvailableSerialNumbers(string calldata registryId, uint256 limit)
        external
        view
        returns (uint256[] memory);

    /**
     * @dev Mark serial numbers as used
     * @param serialNumbers Serial numbers to mark as used
     */
    function markSerialNumbersAsUsed(uint256[] calldata serialNumbers) external;

    /**
     * @dev Check if serial numbers have been used
     * @param serialNumbers Serial numbers to check
     * @return Array indicating which serials are used
     */
    function getSerialNumberUsage(uint256[] calldata serialNumbers)
        external
        view
        returns (bool[] memory);

    /**
     * @dev Batch verify multiple projects
     * @param registryIds Array of registry IDs
     * @param amounts Array of amounts
     * @param serialNumbersArray Array of serial number arrays
     * @return Array of verification results
     */
    function batchVerifyProjects(
        string[] calldata registryIds,
        uint256[] calldata amounts,
        uint256[][] calldata serialNumbersArray
    ) external returns (VerificationResult[] memory);

    /**
     * @dev Get registry name and version
     * @return Registry name and version
     */
    function getRegistryInfo() external view returns (string memory, string memory);
}