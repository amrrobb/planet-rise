import { BigDecimal, BigInt, Address } from "@graphprotocol/graph-ts"
import {
  Token,
  Account,
  TokenBalance,
  CarbonProject,
  Retirement,
  PlanetState,
  DailyStats
} from "../generated/schema"

// Constants
let ZERO_BI = BigInt.fromI32(0)
let ONE_BI = BigInt.fromI32(1)
let ZERO_BD = BigDecimal.fromString("0")
let ONE_BD = BigDecimal.fromString("1")
let DECIMALS = 18

// Common address constants
let ZERO_ADDRESS = Address.fromString("0x0000000000000000000000000000000000000000")

// Initialize token entity
export function createToken(address: Address, name: string, symbol: string, decimals: i32): Token {
  let token = new Token(address.toHexString())
  token.name = name
  token.symbol = symbol
  token.decimals = decimals
  token.totalSupply = ZERO_BI
  token.save()
  return token
}

// Get or create account
export function getOrCreateAccount(address: Address): Account {
  let account = Account.load(address.toHexString())
  if (account == null) {
    account = new Account(address.toHexString())
    account.balance = ZERO_BI
    account.createdAt = BigInt.fromI32(block.timestamp)
    account.lastActive = BigInt.fromI32(block.timestamp)
    account.save()
  }
  return account
}

// Update token balance for account
export function updateTokenBalance(account: Account, token: Token, newBalance: BigInt): void {
  let balanceId = account.id + "-" + token.id
  let balance = TokenBalance.load(balanceId)

  if (balance == null) {
    balance = new TokenBalance(balanceId)
    balance.account = account.id
    balance.token = token.id
  }

  balance.balance = newBalance
  balance.lastUpdated = BigInt.fromI32(block.timestamp)
  balance.save()
}

// Get or create carbon project
export function getOrCreateCarbonProject(projectId: BigInt): CarbonProject {
  let project = CarbonProject.load(projectId.toString())
  if (project == null) {
    project = new CarbonProject(projectId.toString())
    project.totalSupply = ZERO_BI
    project.availableSupply = ZERO_BI
    project.totalRetired = ZERO_BI
    project.totalSold = ZERO_BI
    project.pricePerTon = ZERO_BD
    project.status = "ACTIVE"
    project.isVerified = false
    project.createdAt = BigInt.fromI32(block.timestamp)
    project.updatedAt = BigInt.fromI32(block.timestamp)
    project.save()
  }
  return project
}

// Get or create planet state (singleton)
export function getOrCreatePlanetState(): PlanetState {
  let planet = PlanetState.load("global")
  if (planet == null) {
    planet = new PlanetState("global")
    planet.totalRetired = ZERO_BI
    planet.totalActiveUsers = 0
    planet.totalGuilds = 0
    planet.totalProjects = 0
    planet.healthScore = BigInt.fromI32(50) // Start at 50%
    planet.treeLevel = 1
    planet.experience = ZERO_BI
    planet.totalVolume = ZERO_BD
    planet.averagePrice = ZERO_BD
    planet.lastUpdated = BigInt.fromI32(block.timestamp)
    planet.createdAt = BigInt.fromI32(block.timestamp)
    planet.save()
  }
  return planet
}

// Update daily statistics
export function updateDailyStats(
  retiredAmount: BigInt = ZERO_BI,
  volume: BigDecimal = ZERO_BD,
  newUsers: i32 = 0,
  activeUsers: i32 = 0,
  newGuilds: i32 = 0
): void {
  let date = new Date(block.timestamp * 1000)
  let dateStr = date.toISOString().split('T')[0] // YYYY-MM-DD format

  let stats = DailyStats.load(dateStr)
  if (stats == null) {
    stats = new DailyStats(dateStr)
    stats.date = dateStr
    stats.timestamp = BigInt.fromI32(block.timestamp)
    stats.totalRetired = ZERO_BI
    stats.uniqueRetirers = 0
    stats.averageRetirement = ZERO_BI
    stats.totalVolume = ZERO_BD
    stats.totalTransactions = 0
    stats.averagePrice = ZERO_BD
    stats.newUsers = 0
    stats.activeUsers = 0
    stats.newGuilds = 0
  }

  // Update stats
  stats.totalRetired = stats.totalRetired.plus(retiredAmount)
  stats.totalVolume = stats.totalVolume.plus(volume)
  stats.newUsers += newUsers
  stats.activeUsers = activeUsers
  stats.newGuilds += newGuilds

  // Calculate averages
  if (stats.totalRetired > ZERO_BI && stats.uniqueRetirers > 0) {
    stats.averageRetirement = stats.totalRetired.div(BigInt.fromI32(stats.uniqueRetirers))
  }

  stats.save()
}

// Calculate tree level from CO2 retired
export function calculateTreeLevel(totalCO2: BigInt): i32 {
  let co2 = totalCO2.toI32()
  if (co2 >= 10000) return 5 // Ancient Forest
  if (co2 >= 5000) return 4  // Redwood Forest
  if (co2 >= 1000) return 3  // Mature Forest
  if (co2 >= 500) return 2   // Young Forest
  if (co2 >= 100) return 1   // Seedling
  return 0                   // Bare Planet
}

// Convert BigInt to BigDecimal
export function bigIntToDecimal(amount: BigInt, decimals: i32 = DECIMALS): BigDecimal {
  return amount.toBigDecimal().div(BigDecimal.fromString("1e" + decimals.toString()))
}

// Format price to 2 decimal places
export function formatPrice(price: BigDecimal): BigDecimal {
  return price.truncate(2)
}

// Calculate percentage change
export function calculatePercentageChange(oldValue: BigDecimal, newValue: BigDecimal): BigDecimal {
  if (oldValue.equals(ZERO_BD)) return ZERO_BD
  let change = newValue.minus(oldValue)
  return change.div(oldValue).times(BigDecimal.fromString("100"))
}

// Generate unique ID for entities
export function generateId(prefix: string, uniqueValue: string): string {
  return prefix + "-" + uniqueValue
}

// Check if address is zero address
export function isZeroAddress(address: Address): boolean {
  return address.equals(ZERO_ADDRESS)
}

// Validate required fields
export function validateRequiredString(value: string | null): boolean {
  return value != null && value.length > 0
}

export function validateRequiredBigInt(value: BigInt | null): boolean {
  return value != null && value >= ZERO_BI
}

export function validateRequiredBigDecimal(value: BigDecimal | null): boolean {
  return value != null && value >= ZERO_BD
}