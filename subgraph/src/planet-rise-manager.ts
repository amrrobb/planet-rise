import {
  CarbonProjectRegistered,
  CarbonRetired,
  GuildCreated,
  PlanetStateUpdated,
  CarbonListed,
  CarbonPurchased
} from "../generated/PlanetRiseManager/PlanetRiseManager"
import {
  CarbonProject,
  Retirement,
  Guild,
  PlanetState,
  Listing,
  Purchase,
  Account,
  DailyStats
} from "../generated/schema"
import {
  getOrCreateAccount,
  getOrCreateCarbonProject,
  getOrCreatePlanetState,
  updateDailyStats,
  calculateTreeLevel,
  generateId,
  validateRequiredString,
  validateRequiredBigInt
} from "./utils"

// Handle carbon project registration
export function handleCarbonProjectRegistered(event: CarbonProjectRegistered): void {
  let project = getOrCreateCarbonProject(event.params.projectId)

  // Update project details
  project.name = event.params.name
  project.description = event.params.description
  project.location = event.params.location
  project.category = event.params.category
  project.methodology = event.params.methodology
  project.registry = event.params.registry
  project.registryId = event.params.registryId
  project.vintage = event.params.vintage
  project.totalSupply = event.params.totalSupply
  project.availableSupply = event.params.totalSupply
  project.pricePerTon = event.params.pricePerTon
  project.projectDeveloper = event.params.projectDeveloper
  project.certifications = event.params.certifications
  project.status = "ACTIVE"
  project.isVerified = false
  project.updatedAt = event.block.timestamp

  project.save()

  // Update planet state
  let planet = getOrCreatePlanetState()
  planet.totalProjects = planet.totalProjects + 1
  planet.lastUpdated = event.block.timestamp
  planet.save()
}

// Handle carbon retirement event
export function handleCarbonRetired(event: CarbonRetired): void {
  let retirer = getOrCreateAccount(event.params.retirer)
  let project = getOrCreateCarbonProject(event.params.projectId)
  let planet = getOrCreatePlanetState()

  // Create retirement entity
  let retirementId = generateId("retirement", event.transaction.hash.toHexString() + "-" + event.logIndex.toString())
  let retirement = new Retirement(retirementId)

  retirement.retirer = retirer.id
  retirement.project = project.id
  retirement.amount = event.params.amount
  retirement.reason = event.params.reason
  retirement.dedication = event.params.dedication
  retirement.timestamp = event.block.timestamp
  retirement.blockNumber = event.block.number
  retirement.transactionHash = event.transaction.hash
  retirement.certificateId = event.params.certificateId
  retirement.ipfsHash = event.params.ipfsHash.toHexString()
  retirement.zkProof = event.params.zkProof
  retirement.isVerified = false

  retirement.save()

  // Update project stats
  project.totalRetired = project.totalRetired.plus(event.params.amount)
  project.availableSupply = project.availableSupply.minus(event.params.amount)
  project.updatedAt = event.block.timestamp
  project.save()

  // Update planet state
  planet.totalRetired = planet.totalRetired.plus(event.params.amount)
  planet.experience = planet.experience.plus(event.params.amount)
  planet.treeLevel = calculateTreeLevel(planet.totalRetired)
  planet.healthScore = BigInt.fromI32(Math.min(100, planet.healthScore.toI32() + (event.params.amount.toI32() / 100)))
  planet.lastUpdated = event.block.timestamp
  planet.save()

  // Update user activity
  retirer.lastActive = event.block.timestamp
  retirer.save()

  // Update daily stats
  updateDailyStats(
    event.params.amount,
    project.pricePerTon.times(event.params.amount.toBigDecimal()),
    0,
    1, // Active user
    0
  )
}

// Handle guild creation
export function handleGuildCreated(event: GuildCreated): void {
  let creator = getOrCreateAccount(event.params.creator)

  let guild = new Guild(event.params.guildId.toString())
  guild.name = event.params.name
  guild.description = event.params.description
  guild.creator = creator.id
  guild.totalRetired = BigInt.fromI32(0)
  guild.totalMembers = 1
  guild.level = 1
  guild.experience = BigInt.fromI32(0)
  guild.achievements = []
  guild.rank = 0
  guild.createdAt = event.block.timestamp
  guild.updatedAt = event.block.timestamp

  guild.save()

  // Add creator as leader
  let memberId = generateId("member", guild.id + "-" + creator.id)
  let member = new GuildMember(memberId)
  member.guild = guild.id
  member.account = creator.id
  member.role = "LEADER"
  member.joinedAt = event.block.timestamp
  member.contributions = BigInt.fromI32(0)
  member.lastActive = event.block.timestamp
  member.save()

  // Update planet state
  let planet = getOrCreatePlanetState()
  planet.totalGuilds = planet.totalGuilds + 1
  planet.lastUpdated = event.block.timestamp
  planet.save()

  // Update daily stats
  updateDailyStats(
    BigInt.fromI32(0),
    BigDecimal.fromString("0"),
    0,
    0,
    1 // New guild
  )
}

// Handle planet state updates
export function handlePlanetStateUpdated(event: PlanetStateUpdated): void {
  let planet = getOrCreatePlanetState()

  planet.healthScore = event.params.healthScore
  planet.treeLevel = event.params.treeLevel.toI32()
  planet.experience = event.params.experience
  planet.lastUpdated = event.block.timestamp

  planet.save()
}

// Handle carbon listing in marketplace
export function handleCarbonListed(event: CarbonListed): void {
  let seller = getOrCreateAccount(event.params.seller)
  let project = getOrCreateCarbonProject(event.params.projectId)

  let listingId = generateId("listing", event.transaction.hash.toHexString() + "-" + event.logIndex.toString())
  let listing = new Listing(listingId)

  listing.project = project.id
  listing.seller = seller.id
  listing.amount = event.params.amount
  listing.pricePerTon = event.params.pricePerTon
  listing.totalPrice = event.params.pricePerTon.times(event.params.amount.toBigDecimal())
  listing.currency = event.params.currency
  listing.createdAt = event.block.timestamp
  listing.expiresAt = event.params.expiresAt
  listing.isActive = true

  listing.save()

  // Update user activity
  seller.lastActive = event.block.timestamp
  seller.save()
}

// Handle carbon purchase
export function handleCarbonPurchased(event: CarbonPurchased): void {
  let buyer = getOrCreateAccount(event.params.buyer)
  let project = getOrCreateCarbonProject(event.params.projectId)

  // Create purchase entity
  let purchaseId = generateId("purchase", event.transaction.hash.toHexString() + "-" + event.logIndex.toString())
  let purchase = new Purchase(purchaseId)

  // Find the listing (we'll need to store listing ID in event or query by seller and project)
  let listingId = generateId("listing", event.params.listingTxHash.toHexString())
  let listing = Listing.load(listingId)

  purchase.listing = listingId
  purchase.buyer = buyer.id
  purchase.amount = event.params.amount
  purchase.totalPrice = event.params.totalPrice
  purchase.currency = event.params.currency
  purchase.timestamp = event.block.timestamp
  purchase.blockNumber = event.block.number
  purchase.transactionHash = event.transaction.hash

  purchase.save()

  // Update listing
  if (listing != null) {
    listing.isActive = false
    listing.save()
  }

  // Update project stats
  project.totalSold = project.totalSold.plus(event.params.amount)
  project.updatedAt = event.block.timestamp
  project.save()

  // Update user activity
  buyer.lastActive = event.block.timestamp
  buyer.save()

  // Update daily stats
  updateDailyStats(
    BigInt.fromI32(0),
    event.params.totalPrice,
    0,
    1, // Active user
    0
  )
}

import { GuildMember } from "../generated/schema"