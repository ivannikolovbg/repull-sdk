# Changelog

All notable changes to `@repull/sdk` and `@repull/types` are recorded here.
This project follows [Semantic Versioning](https://semver.org/).

## 0.2.128 — 2027-01-01

- Airbnb booking settings: `instantBook.guestCategory` uses Airbnb's own values, `everyone`, `well_reviewed_guests` and `off`. A read returns `well_reviewed_guests` (was `experienced_guests_only`); a write still accepts the older `experienced_guests_only` and `recommended_guests_only`, which mean `well_reviewed_guests`. Same for Airbnb properties. Also picks up the other spec changes since the last release.

## 0.2.127 — 2027-01-01

- Vrbo house rules (`PUT /v1/channels/vrbo/listings/{id}/house-rules`): the request body declares its limits — every note at most 50 characters, `customRules` up to 3 rules of 1–150 characters, `maxGuests` / `maxAdults` 1–99, `minimumAge` 0–100. `vrbo.customRules` on listing content is now at most 150 characters per rule (was 500).
- `VrboCalendarJobQueued` (the `202` of a Vrbo-only calendar write) has an optional `warning` string, set when some nights were not written (e.g. nights after the end of the calendar, today + 1,095 days).
- Docs: current descriptions for the 1,095-day calendar horizon on calendar writes, the nightly `price` on Airbnb calendar reads, and the `fix` text of Vrbo refusals.

## 0.2.126 — 2026-12-31

- Docs: every example in the spec now uses made-up ids, confirmation codes, names and addresses (more real customer values had been copied into listing, reservation, conversation, message, review and channel-id examples). No change to any operation or schema shape.

## 0.2.125 — 2026-12-31

- Docs: spec examples use made-up ids (a real listing id had been copied into the `ListingPublishBookingAccepted` and listing-settings examples). Also picks up current descriptions for disconnecting a connection, applying mappings and deactivating a workspace.

## 0.2.124 — 2026-12-31

- Fix: batch rate-plan write models no longer re-declare `channels` or `ratePlanId` (the Booking.com-only rule is in the description).

## 0.2.123 — 2026-12-31

- Expedia rate plans: derived plans (`derived.kind` non_refundable | package, `alsoCreated`, `alreadyExisted`, `linkErrors`, catalog `derived.available`), `pricingModel` on rate plans, and per-guest `occupancyPrices` for Expedia rate plans on `PUT /v1/availability/{propertyId}`; errors `no_refundable_parent`, `derived_not_available`, `pricing_model_not_supported`.

## 0.2.122 — 2026-12-30

- Card vault: list/get/delete cards, one-time reveal link, workspace settings (`cardVault`), `card` on reservations, card-vault webhook events; `ratePlan.mealPlan` on reservations.

## 0.2.121 — 2026-12-30

- Listing settings: new `sameDayCutoff` (same-day booking cut-off, e.g. `{"time": "20:00"}` = no same-day bookings after 8 PM) on `GET` and `PATCH /v1/listings/{id}/settings`, top level and per channel (Expedia, Airbnb, Booking.com) — vanio-repull-api#1220.

## 0.2.120 — 2026-12-30

- Regenerated from the live spec (automated spec refresh).

## 0.2.119 — 2026-12-29

New endpoints:

- Seasonal rule groups: save a set of seasonal pricing rules once and reuse it across listings. `GET/POST /v1/pricing/seasonal-rule-groups`, `GET/PUT/DELETE /v1/pricing/seasonal-rule-groups/{id}`.
- `PUT /v1/listings/{id}/pricing`: apply seasonal rule groups to a listing, or remove them.
- `GET /v1/listings/{id}/pricing/length-of-stay/prices` (beta): read back the length-of-stay prices Repull sent.
- `POST /v1/listings/{id}/pull/booking`: refresh a listing from Booking.com.
- `PUT` / `PATCH /v1/channels/expedia/listings/{id}/connectivity`: turn Expedia Rate Auto-Renewal off or on for a listing.

New fields and request shapes:

- `PUT /v1/availability/{propertyId}` accepts an `operations[]` list (several changes in one request) and channel-scoped changes.
- `POST /v1/connect/booking/verify` accepts several Booking.com hotels in one request (bulk claim) and returns a result per hotel.
- `airbnbStanding` on listings, properties and Airbnb connections.
- `reputation` and `reputationAtBooking` on a reservation's primary guest, and `reputation` on inquiry guests.
- `roomAccessibilityFeatures` on Airbnb listing rooms (`GET /v1/channels/airbnb/listings/{id}/rooms`).
- Airbnb alterations show the host payout before and after the change (`originalHostPayout`, `newHostPayout`).
- Expedia: property list items, promotions, and Expedia versions of the invalid-card and guest-misconduct reports.

Type changes (check your code if you compare these as numbers):

- `Transaction.reservationId` and `Transaction.listingId` are now strings.
- `promotionId` is now a string.
- Invalid-card and guest-misconduct report bodies are now one shape per channel (Booking.com or Expedia).

## 0.2.118 — 2026-12-28

- Regenerated from the live spec (automated spec refresh).

## 0.2.117 — 2026-12-27

- Availability writes (`PUT /v1/availability/{propertyId}`, `PATCH /v1/availability/batch`): a channel entry can be `status: "skipped"` with `skipReason` (`pms_write_policy_off`, `pms_calendar_write_unsupported`, `pms_link_inactive`), and `synced.skipped` counts them. `GET /v1/listings/{id}/calendar-sync`: the same three values in `offReason`.

## 0.2.116 — 2026-12-26

- New: `GET /v1/reservations/{id}/virtual-card`
- Regenerated from the live spec (automated spec refresh).

## 0.2.115 — 2026-12-26

- Regenerated from the live spec (automated spec refresh).

## 0.2.114 — 2026-12-25

- New: `GET /v1/listings/{id}/settings`
- New: `PATCH /v1/listings/{id}/settings`
- `repull.listings.settings`: `get(listingId)`, `update(listingId, body)` for a listing's booking settings on every connected channel (advance notice, booking window, Instant Book, preparation time, check-in, check-out), changed without publishing. New `@repull/types` aliases `ListingSettingsResponse`, `ListingSettingsUpdateRequest`, `ListingSettingsUpdateResponse`.
- Expedia: `calendar` on Expedia property summaries (`ExpediaPropertyCalendarAccess`) and per-property `properties` on the `account.calendar_access_changed` payload.
- Updated description of `policies.booking.advanceBooking` on `PUT /v1/listings/{id}/content`.
- Regenerated from the live spec.

## 0.2.113 — 2026-12-25

- New: `DELETE /v1/channels/airbnb/listings/{id}/seamless-entry`
- New: `GET /v1/channels/airbnb/listings/{id}/seamless-entry`
- New: `PUT /v1/channels/airbnb/listings/{id}/seamless-entry`
- `repull.channels.airbnb.seamlessEntry`: `get(listingId)`, `update(listingId, body)`, `disable(listingId)` for Airbnb Seamless Entry. New `@repull/types` aliases `AirbnbSeamlessEntryResponse`, `AirbnbSeamlessEntryUpdateRequest`. `channelDetails.airbnb.seamlessEntry` on reservations; webhook event `airbnb.seamless_entry.disconnected`.
- Regenerated from the live spec.

## 0.2.112 — 2026-12-25

- New: `GET /v1/channels/airbnb/listings/{id}/optimize`
- New: `GET /v1/channels/airbnb/optimize`
- New: `POST /v1/channels/airbnb/listings/{id}/optimize/{opportunityId}`
- New: `POST /v1/channels/airbnb/optimize/bulk`
- `repull.channels.airbnb.optimize`: `get(listingId)`, `decide(listingId, opportunityId, { activated, exclusions })`, `list({ state, listing_id, ... })`, `bulkDecide({ activated, items })` for Optimize for Airbnb. New `@repull/types` aliases: `AirbnbOptimize*`, `ChannelClosure`. Webhook events `airbnb.optimize.opportunities_refreshed`, `airbnb.optimize.window_started`, `airbnb.optimize.window_ended`.
- New fields: `channelClosures` on availability days, `channelDetails.airbnb.exclusiveForAirbnb` on reservations, new `keptClosed` reasons, `host` on the Airbnb and unified listing quality responses.
- Regenerated from the live spec.

## 0.2.111 — 2026-12-25

- New: `DELETE /v1/channels/booking/listings/{id}/photos`
- New: `GET /v1/channels/booking/listings/{id}/details`
- New: `GET /v1/channels/booking/listings/{id}/photos`
- New: `GET /v1/channels/booking/listings/{id}/quality`
- New: `GET /v1/channels/booking/listings/{id}/rooms`
- New: `GET /v1/listings/{id}/quality`
- New: `PATCH /v1/channels/booking/listings/{id}/photos`
- New: `POST /v1/channels/booking/listings/{id}/photos`
- New: `PUT /v1/channels/booking/listings/{id}/details`
- New: `PUT /v1/channels/booking/listings/{id}/photos/cover`
- New: `PUT /v1/channels/booking/listings/{id}/photos/order`
- New: `PUT /v1/channels/booking/listings/{id}/rooms`
- Regenerated from the live spec (automated spec refresh).

## 0.2.110 — 2026-12-24

Currency conversion for channel prices: `PUT /v1/listings/{id}/markups` accepts `fx` (`{ "enabled": true, "markupPct": 2 }`) to convert prices from the listing currency to the channel currency. Listing and markups reads carry `currency`, `channelCurrency` and `fx`. Booking.com setup (`create-property`) accepts `currency` and refuses one Booking.com does not allow for the country with `422 currency_not_allowed` (`valid_values`). Availability write results report per channel `currency`, `sourceCurrency`, `fxRate`, `fxRateDate`, `fxMarkupPct`, and `priceRefused` when a price was not sent because the currencies differ (`currency_mismatch` / `currency_conversion_unavailable`).

## 0.2.109 — 2026-12-23

- Regenerated from the live spec (automated spec refresh).

## 0.2.108 — 2026-12-22

One transactions ledger for every channel: `GET /v1/transactions` gains `account` / `account_id` (one connected account), `start_date` / `end_date` (filed date), `payout_id` (one payout and every line it paid), `confirmation_code` (every row for one reservation) and `include_total`; `platform` adds `expedia`. Each row carries `account` and channel-specific `details` (`airbnb`, `booking`, `vrbo`, `expedia`); the page carries `dataFreshness`. New `POST /v1/transactions/refresh` reads the ledger from the channels now (optional `platform`, `account`, `account_id`, `start_date`, `end_date`) and returns what happened to each account. See https://repull.dev/docs/api/transactions.

Newly deprecated (they keep working; responses carry `Deprecation: true` — see https://repull.dev/docs/channel-endpoints-migration): `GET`/`POST /v1/channels/airbnb/transactions`, `GET /v1/channels/booking/transactions`, `GET`/`POST /v1/channels/vrbo/transactions`, `GET /v1/channels/expedia/transactions`.

SDK: `repull.transactions.list()` takes the new filters (typed as `TransactionListQuery`) and returns `dataFreshness`; new `repull.transactions.refresh()`; `repull.channels.booking.transactions.list()` and `repull.channels.vrbo.transactions.list()`/`refresh()` are marked `@deprecated`. New exported types: `RecordAccount`, `TransactionDetails`, `LedgerFreshness`, `LedgerRefreshAccount`, `TransactionListQuery`, `TransactionListResponse`, `TransactionRefreshRequest`, `TransactionRefreshResponse`.

- Regenerated from the live spec (automated spec refresh).

## 0.2.107 — 2026-12-21

- Regenerated from the live spec (automated spec refresh).

## 0.2.106 — 2026-12-19

Unified availability and rates: new `GET /v1/availability` (many listings in one call: `listing_ids`, `source=channel`, `room_level`, `include`, `hotel_id`, `channel`), `GET /v1/availability/{propertyId}/jobs/{jobId}` and `GET`/`PUT /v1/listings/{id}/base-rates`. `PUT /v1/availability/{id}` gains the rate-plan write (`ratePlanId`, `occupancyPrices`, `minNightsArrival`/`maxNightsArrival`, `minAdvanceRes`/`maxAdvanceRes`, `closed`, `verify`, `currency`) and `channels: ["vrbo"]`; `PATCH /v1/availability/batch` takes `items[]`; `PATCH /v1/listings/{id}/rate-plans/{ratePlanId}` takes `occupancyRules`. The unified availability read gains `storedWindow`, `dataFreshness`, `fullStayRequired` and `source=channel`.

Newly deprecated (they keep working; responses carry `Deprecation: true` — see https://repull.dev/docs/channel-endpoints-migration): `GET`/`PUT /v1/channels/booking/availability`, `GET /v1/channels/airbnb/reservations`, `GET /v1/channels/airbnb/listings/{id}/availability`, `GET`/`PUT /v1/channels/vrbo/listings/{id}/availability`, `GET`/`PUT /v1/channels/vrbo/listings/{id}/rates`.

- Regenerated from the live spec (automated spec refresh).

## 0.2.105 — 2026-12-18

Booking.com review replies: reviews carry `replyStatus` (`pending`, `published`, `rejected`) and `replyStatusAt` — where the host's reply stands in Booking.com's moderation. `POST /v1/reviews/{id}/reply` returns them too; a review that already has a reply is `409 already_replied` carrying that reply, a score-only review is `422 reply_not_allowed`, a rejected reply is sent again as an edit (`409 reply_edit_unavailable` without an Extranet login), and a Booking.com refusal is `422 booking_rejected` with Booking.com's reason. See https://repull.dev/docs/reviews.

- Regenerated from the live spec (automated spec refresh).

## 0.2.104 — 2026-12-18

Listing content: `PUT /v1/listings/{id}/content` now declares every field it accepts — `space`, `guestAccess`, `interactionWithGuests`, `neighborhoodOverview`, `transit`, `notes`, `stayRules`, `checkinGuide`, `permits`; `details.propertySize`/`yearBuilt`/`numberOfFloors`/`listingFloor`/`directions`/`houseManual`/`wifiNetwork`/`wifiPassword`; `pricing.earlyBirdDays`/`earlyBirdDiscount`/`lastMinuteDays`/`lastMinuteDiscount`; `policies.damageDeposit`, `policies.petFee`, `policies.booking.copyFees`. Also carries the Vrbo-only `vrbo` object on listing content, `followUp` on the Vrbo publish job and the extra `sections` values on `POST /v1/listings/{id}/publish/vrbo`.

- Regenerated from the live spec (automated spec refresh).

## 0.2.103 — 2026-12-18

Booking.com setup: rename a property (`PATCH /v1/channels/booking/properties/{id}`); read a room's occupancy and bathrooms (`GET …/rooms/{roomId}`) and change them with the room rename (`maxGuests`, `maxAdults`, `maxChildren`, `bathrooms`, `bathroomDetails`); a rate plan's Booking.com pricing type (`pricingType`, `maxOccupancy`, `confirm` on `PATCH /v1/listings/{id}/rate-plans/{ratePlanId}`); `create-property` on `POST /v1/channels/booking/setup` takes the name, category, occupancy, rooms, advance booking, pricing type and accepted payment types; `PUT /v1/listings/{id}/content` takes `occupancy.maxAdults`/`maxChildren`/`bathroomDetails` and `policies.booking.advanceBooking`. See https://repull.dev/docs/channels/booking/setup.

- New: `GET /v1/channels/booking/properties/{id}/rooms/{roomId}`
- New: `PATCH /v1/channels/booking/properties/{id}`
- Regenerated from the live spec (automated spec refresh).

## 0.2.102 — 2026-12-18

Booking.com host profile: read and set the host profile, photo, host messages and languages spoken, on one property or all. See https://repull.dev/docs/channels/booking/host-profile.

- New: `DELETE /v1/channels/booking/properties/{id}/host-profile/photo`
- New: `GET /v1/channels/booking/properties/{id}/host-profile`
- New: `PUT /v1/channels/booking/host-profile`
- New: `PUT /v1/channels/booking/properties/{id}/host-profile`
- New: `PUT /v1/channels/booking/properties/{id}/host-profile/photo`
- Regenerated from the live spec (automated spec refresh).

## 0.2.101 — 2026-12-17

- New: `POST /v1/connect/streamline/credentials` — connect Streamline VRS (Partner OLB) with the token key, token secret and distributor code.
- `GET /v1/quotes`: `pricingSource` can be `pms` (a live quote from the PMS that manages the listing) and the new `provider` field names that PMS.
- Regenerated from the live spec (automated spec refresh).

## 0.2.100 — 2026-12-17

- `GET /v1/billing` and `GET /v1/usage/tier`: `billingUnit` (`listing` or `room`) and `billable` (`unit`, `quantity`, `listings`, `rooms`); `GET /v1/billing?include=listings` adds `billable.byListing`.
- New: `GET /v1/listings/{id}/calendar-settings`
- New: `PATCH /v1/listings/{id}/calendar-settings`
- Regenerated from the live spec (automated spec refresh).

## 0.2.99 — 2026-12-16

- Find reservations by confirmation code: `repull.reservations.list({ confirmation_code })` (exact match on the channel's code). `@repull/types` also carries the deprecated aliases `confirmationCode`, `start_date`, `end_date`.
- `@repull/types`: `number_of_days` on `GET /v1/availability/{propertyId}`; `maxNights`, `closedToArrival`, `closedToDeparture` on `PropertyAvailabilityDay`; 422 / 429 on `listBookingReservations`.
- Deprecated (`@deprecated` in `@repull/types`, still working): `GET /v1/channels/vrbo/reservations` (use `GET /v1/reservations?platform=vrbo`) and the Expedia listing availability and rate-plan operations.
- Regenerated from the live spec.

## 0.2.98 — 2026-12-16

- Booking.com charges: remove a charge with configuration null; copy_fees on create-property; Booking.com-only pets (policies.booking.allowsPets).
- `PUT /v1/channels/booking/charges`: `charges` is now an object with `property_charges` / `room_charges` arrays (was an array); only the charge types named are changed.
- `POST /v1/channels/booking/setup` (`create-property`): `copy_fees` (default `true`).
- `@repull/types`: `policies.booking.allowsPets` on `ListingContentUpdateRequest` (`PUT /v1/listings/{id}/content`).
- Regenerated from the live spec.

## 0.2.97 — 2026-12-16

- Webhooks: `workspaceScope` (`all` | `attached`) — send events only to attached workspaces, e.g. to keep staging and production apart. An attached endpoint with no workspaces receives nothing.
- `POST /v1/webhooks/{id}/test` can answer 409 `workspace_not_attached` when the endpoint would not receive the event.
- `@repull/types`: `WebhookSubscription.workspaceScope`, and `workspaceScope` on the create / update bodies.
- Regenerated from the live spec.

## 0.2.96 — 2026-12-16

- Airbnb checkout requests: new `PUT /v1/channels/airbnb/listings/{id}/checkout-guide` sets what the guest is asked to do before leaving (`requestsBeforeCheckout`) and the lock-up step (`lockUp: { enabled, detail }`); send only the fields to change, `null` clears one. The answer is what Airbnb holds after the write, read back.
- `GET …/house-rules` and `GET …/checkout-guide` take `source` (`live` reads Airbnb now, default `stored`). House rules now carry `requestsDuringStay`, `localRules`, `quietHours`, `requestsSource` and `requestsSyncedAt`; the checkout guide carries `requestsBeforeCheckout` and `lockUp`.
- `PUT …/house-rules` takes either the listing-wide rules (`requestsDuringStay`, `localRules`, `quietHours`, …) or the written rules for one language.
- `@repull/types`: `operations['update_airbnb_checkout_guide']`. The SDK has no named methods for the Airbnb house-rules / checkout-guide routes, so call it with ``repull.request('PUT', `/v1/channels/airbnb/listings/${id}/checkout-guide`, { body })``.
- Regenerated from the live spec.

## 0.2.95 — 2026-12-16

- Booking.com rooms: rename a room (`PATCH /v1/channels/booking/properties/{id}/rooms/{roomId}`) and list the names it can take (`GET …/rooms/{roomId}/names`), without touching prices or availability.
- `@repull/sdk`: `repull.channels.booking.properties.roomNames(id, roomId, { unitTypeId?, hotel_id? })` and `renameRoom(id, roomId, { unitNameId?, name?, unitTypeId? }, { hotelId? })`. New types: `BookingRoomRenameRequest`, `BookingRoomRenameResponse`, `BookingRoomNamesResponse`.
- Regenerated from the live spec.

## 0.2.94 — 2026-12-16

- `GET /v1/channels/airbnb/reservations/{code}`: the reservation now carries `guestAirbnbId` at the top level, the guest's Airbnb user id as a string (the number in the guest's airbnb.com profile URL). Same value as `airbnb.guestAirbnbId`; `null` when Airbnb has not given it.
- Removed `senderAvatar` from messages (`GET /v1/conversations/{id}/messages`) and `guestAvatar` from reviews (`GET /v1/reviews`, `GET /v1/reviews/{id}`). The API never returned them: Airbnb, Booking.com and Vrbo do not share guest photos. `guestProfilePicture` on Airbnb reservations is always `null`, and `senderAvatar` on message webhooks is only set for a teammate's message.
- Regenerated from the live spec.

## 0.2.93 — 2026-12-16

- Workspaces: `client.workspaces.list({ active })` accepts the `active` filter (`'true'`, `'false'`, `'all'`). Left out, the API lists active workspaces only (deactivated ones hidden since 2026-12-15), and a lookup by `externalRef` also finds a deactivated workspace.
- Regenerated from the live spec.

## 0.2.92 — 2026-12-15

- `GET /v1/channels/booking/properties/{id}/rooms`: each rate plan now carries `policyCode`, Booking.com's own cancellation policy code. `policy` is named from that code with the same names `GET /v1/listings/{id}/rate-plans` uses (`flexible`, `non_refundable`, …), never from Booking.com's label. `policyCode` is `null` when `source` is `mirror`.
- Regenerated from the live spec.

## 0.2.91 — 2026-12-15

- Rate plans (Booking.com and Expedia): `GET/POST /v1/listings/{id}/rate-plans`, `GET /v1/listings/{id}/rate-plans/catalog`, `GET/PATCH/DELETE /v1/listings/{id}/rate-plans/{ratePlanId}`. Covers standalone and derived plans (`adjustPercent` against a parent), meal plans, cancellation policies, linked listings, deactivate and reactivate. New schemas: `RatePlan`, `RatePlanCreateRequest`, `RatePlanUpdateRequest`, `RatePlanListResponse`, `RatePlanResponse`, `RatePlanCatalogResponse`.
- Length-of-stay pricing: `GET/PUT /v1/listings/{id}/pricing/length-of-stay` (discount tiers for Airbnb, Booking.com and Vrbo) and `PUT /v1/listings/{id}/pricing/length-of-stay/prices` (beta).
- `GET /v1/listings/{id}`: `capabilities.ratePlans` and `capabilities.pricing.lengthOfStay`.
- Regenerated from the live spec.

## 0.2.90 — 2026-12-15

- Webhooks: `workspaceIds` on `POST /v1/webhooks` and `PATCH /v1/webhooks/{id}`, returned on `WebhookSubscription`. Limits an endpoint to chosen workspaces (your own workspace id and/or sub-workspace ids from `GET /v1/workspaces`), so staging and production sub-workspaces can have separate endpoints. `null` = every workspace (the default).
- Regenerated from the live spec.

## 0.2.89 — 2026-12-15

- Airbnb promotions: `PATCH /v1/listings/{id}/promotions/{promotionId}` takes `blackoutDates` (`{ add, remove }`, new `PromotionBlackoutDatesChange`) to block dates on Airbnb's top-rated-guests and mobile-only promotions; `Promotion` now returns `blackoutDates` and `blackoutQuota` (exact used / available blackout days per year)
- `GET /v1/listings/{id}/promotions` takes `status` (`enabled` | `disabled` | `all`) to include disabled promotions
- `POST /v1/listings/promotions/bulk` gains action `update` (with `blackoutDates`)
- Reservations: exact promotion usage per booking — `ReservationMoneyLine.promotionId`, new `ReservationPromotionLine`, `ReservationHostFinancials.promotions`
- `listings.promotions.list()` takes `status`; `PromotionBlackoutDatesChange` and `ReservationPromotionLine` type exports
- Regenerated from the live spec.

## 0.2.88 — 2026-12-15

- New: `GET/PUT /v1/channels/airbnb/listings/{id}/contracts` (`get_airbnb_listing_contract`, `set_airbnb_listing_contract_reasons`) and `PUT/DELETE /v1/channels/airbnb/listings/{id}/contracts/{locale}` (`upload_airbnb_listing_contract`, `delete_airbnb_listing_contract`) — upload rental agreements to Airbnb listings per language, and follow Airbnb's review of each file
- New webhook: `listing.contract.status_changed`
- SDK: `channels.airbnb.listings.contracts.get(id)`, `.setReasons(id, reasons)`, `.upload(id, locale, { fileUrl, fileName, reasons })`, `.delete(id, locale)`.
- Regenerated from the live spec (automated spec refresh).

## 0.2.87 — 2026-12-15

- New: `GET /v1/channels/airbnb/listings/{id}/content-reviews` (`get_airbnb_content_reviews`) — what Airbnb flagged in a listing's house rules and checkout requests, with the exact text (`annotations`, `endIndex` inclusive) and how to fix it; `fieldTypes`, `source=live`
- `GET /v1/channels/airbnb/listings/{id}/house-rules` and `…/checkout-guide` carry `contentReview`
- New webhook: `listing.content_review.status_changed`
- SDK: `channels.airbnb.listings.contentReviews(id, { fieldTypes, source })`.
- Regenerated from the live spec (automated spec refresh).

## 0.2.86 — 2026-12-15

- New: `POST /v1/channels/airbnb/setup` (`airbnb_setup`) — create, add or link rooms, unlink, activate and delete Airbnb multi-unit properties
- New: `GET` / `PUT /v1/channels/airbnb/properties/{id}`
- New: `GET` / `POST` / `PATCH` / `DELETE /v1/channels/airbnb/properties/{id}/photos`
- `POST /v1/listings/{id}/publish/airbnb` accepts `airbnbPropertyId`; hotels carry `status` and `hostId`
- SDK: `channels.airbnb.setup(body, { idempotencyKey })`, `channels.airbnb.properties.get/update`, `channels.airbnb.properties.photos.list/add/update/delete`.
- Regenerated from the live spec (automated spec refresh).

## 0.2.85 — 2026-12-14

- New: `GET /v1/reservations/guest-misconduct-categories`
- New: `POST /v1/reservations/{id}/guest-misconduct`
- New: `POST /v1/reservations/{id}/invalid-card`
- New: `POST /v1/reservations/{id}/no-show`
- SDK: `reservations.reportNoShow`, `reservations.reportInvalidCard`, `reservations.reportGuestMisconduct`, `reservations.guestMisconductCategories`; `listings.update` accepts `unitCount`.
- Regenerated from the live spec (automated spec refresh).

## 0.2.84 — 2026-12-14

- Regenerated from the live spec (automated spec refresh).

## 0.2.83 — 2026-12-13

- Regenerated from the live spec (automated spec refresh).

## 0.2.82 — 2026-12-09

- Regenerated from the live spec (automated spec refresh).

## 0.2.81 — 2026-12-08

- Regenerated from the live spec: `syncEnabled` removed from the Airbnb and Booking.com listing-map requests (`map_airbnb_listing`, `map_booking_room`); the API ignores it if sent.
- Regenerated from the live spec (automated spec refresh).

## 0.2.80 — 2026-12-07

- Regenerated from the live spec: `POST /v1/connections/{id}/imports` (`startConnectionImport`) in `@repull/types` now documents PMS connections (Hostaway, Guesty, Smoobu and the rest): the `full` and `listings` scopes, PMS connection handles for `id`, and `replacedImportId` for PMS imports. Doc comments only; no type shape changes.

## 0.2.79 — 2026-12-06

- Regenerated from the live spec (automated spec refresh).

## 0.2.78 — 2026-12-05

- New: transaction rows (Airbnb, Vrbo and `/v1/transactions`) carry `collapsedLineCount` — on a `type: "inactive_listings"` row, how many lines on listings that are not billed it stands for.
- New: `payout.statementUnavailableReason` on transactions (`covers_inactive_listings`) says why a payout has no statement.
- New: `403 ListingInactive` on `GET /v1/transactions/{id}/statement`, `GET /v1/channels/airbnb/resolutions/{id}`, and `GET`/`DELETE` on `/v1/unit-blocks/{id}` and `/v1/group-holds/{id}` when the record belongs to an inactive listing.
- New: `PUT /v1/usage/spend-cap`
- Regenerated from the live spec (automated spec refresh).

## 0.2.77 — 2026-12-04

- Regenerated from the live spec (automated spec refresh).

## 0.2.76 — 2026-12-03

- New: `DELETE /v1/channels/expedia/listings/{id}/closures`
- New: `DELETE /v1/channels/expedia/listings/{id}/photos`
- New: `DELETE /v1/channels/expedia/listings/{id}/rates/{ratePlanId}`
- New: `DELETE /v1/channels/expedia/listings/{id}/rooms`
- New: `DELETE /v1/channels/expedia/listings/{id}/videos`
- New: `GET /v1/channels/expedia/connection`
- New: `GET /v1/channels/expedia/jobs/{jobId}`
- New: `GET /v1/channels/expedia/listings/{id}/amenities`
- New: `GET /v1/channels/expedia/listings/{id}/availability`
- New: `GET /v1/channels/expedia/listings/{id}/booking-settings`
- New: `GET /v1/channels/expedia/listings/{id}/cancellation`
- New: `GET /v1/channels/expedia/listings/{id}/checkin-guide`
- New: `GET /v1/channels/expedia/listings/{id}/checkout-guide`
- New: `GET /v1/channels/expedia/listings/{id}/closures`
- New: `GET /v1/channels/expedia/listings/{id}/connectivity`
- New: `GET /v1/channels/expedia/listings/{id}/content`
- New: `GET /v1/channels/expedia/listings/{id}/descriptions`
- New: `GET /v1/channels/expedia/listings/{id}/details`
- New: `GET /v1/channels/expedia/listings/{id}/fees`
- New: `GET /v1/channels/expedia/listings/{id}/house-rules`
- New: `GET /v1/channels/expedia/listings/{id}/location`
- New: `GET /v1/channels/expedia/listings/{id}/payment-terms`
- New: `GET /v1/channels/expedia/listings/{id}/permits`
- New: `GET /v1/channels/expedia/listings/{id}/photos`
- New: `GET /v1/channels/expedia/listings/{id}/points-of-interest`
- New: `GET /v1/channels/expedia/listings/{id}/pricing`
- New: `GET /v1/channels/expedia/listings/{id}/quality`
- New: `GET /v1/channels/expedia/listings/{id}/rate-insights`
- New: `GET /v1/channels/expedia/listings/{id}/rates`
- New: `GET /v1/channels/expedia/listings/{id}/rates/{ratePlanId}`
- New: `GET /v1/channels/expedia/listings/{id}/rooms`
- New: `GET /v1/channels/expedia/listings/{id}/videos`
- New: `GET /v1/channels/expedia/properties`
- New: `GET /v1/channels/expedia/properties/{propertyId}`
- New: `GET /v1/channels/expedia/reservations/{code}`
- New: `GET /v1/channels/expedia/reservations/{code}/access-instructions`
- New: `GET /v1/channels/expedia/transactions`
- New: `GET /v1/connect/expedia-login/status`
- New: `GET /v1/listings/{id}/publish/expedia`
- New: `PATCH /v1/channels/expedia/listings/{id}/photos`
- New: `PATCH /v1/channels/expedia/properties/{propertyId}`
- New: `POST /v1/channels/expedia/alterations`
- New: `POST /v1/channels/expedia/listings/{id}/cancellation`
- New: `POST /v1/channels/expedia/listings/{id}/closures`
- New: `POST /v1/channels/expedia/listings/{id}/photos`
- New: `POST /v1/channels/expedia/listings/{id}/rates`
- New: `POST /v1/channels/expedia/listings/{id}/rates/bulk`
- New: `POST /v1/channels/expedia/listings/{id}/videos`
- New: `POST /v1/channels/expedia/properties`
- New: `POST /v1/channels/expedia/properties/{propertyId}/offline`
- New: `POST /v1/channels/expedia/properties/{propertyId}/online`
- New: `POST /v1/channels/expedia/properties/{propertyId}/photos`
- New: `POST /v1/channels/expedia/properties/{propertyId}/refresh`
- New: `POST /v1/channels/expedia/properties/{propertyId}/room-types`
- New: `POST /v1/channels/expedia/reservations/{code}`
- New: `POST /v1/channels/expedia/reviews/{id}/request-review`
- New: `POST /v1/connect/expedia-login/code`
- New: `POST /v1/connect/expedia-login/session`
- New: `POST /v1/listings/{id}/publish/expedia`
- New: `PUT /v1/channels/expedia/listings/{id}/amenities`
- New: `PUT /v1/channels/expedia/listings/{id}/availability`
- New: `PUT /v1/channels/expedia/listings/{id}/booking-settings`
- New: `PUT /v1/channels/expedia/listings/{id}/cancellation`
- New: `PUT /v1/channels/expedia/listings/{id}/checkin-guide`
- New: `PUT /v1/channels/expedia/listings/{id}/descriptions`
- New: `PUT /v1/channels/expedia/listings/{id}/details`
- New: `PUT /v1/channels/expedia/listings/{id}/fees`
- New: `PUT /v1/channels/expedia/listings/{id}/house-rules`
- New: `PUT /v1/channels/expedia/listings/{id}/location`
- New: `PUT /v1/channels/expedia/listings/{id}/payment-terms`
- New: `PUT /v1/channels/expedia/listings/{id}/permits`
- New: `PUT /v1/channels/expedia/listings/{id}/photos/cover`
- New: `PUT /v1/channels/expedia/listings/{id}/photos/order`
- New: `PUT /v1/channels/expedia/listings/{id}/points-of-interest`
- New: `PUT /v1/channels/expedia/listings/{id}/pricing`
- New: `PUT /v1/channels/expedia/listings/{id}/rates/{ratePlanId}`
- New: `PUT /v1/channels/expedia/listings/{id}/rates/{ratePlanId}/status`
- New: `PUT /v1/channels/expedia/listings/{id}/rooms`
- New: `PUT /v1/channels/expedia/properties/{propertyId}/sync`
- New: `PUT /v1/channels/expedia/reservations/{code}/access-instructions`
- Regenerated from the live spec (automated spec refresh).

## 0.2.75 — 2026-12-02

- New: several units in one booking — `units` (`ReservationUnitLine[]`: `listingId`, optional `unitId`, `quantity`, per-line guests) and `groupHoldId` on `reservations.create()` (`POST /v1/reservations`); `reservations` on `ReservationCreateResponse` lists every reservation created. `listingId` is now optional (send it for one unit, or `units` for several).
- New: `repull.unitBlocks` — `list()`, `create()`, `get()`, `delete()` (`/v1/unit-blocks`, `/v1/unit-blocks/{id}`); types `UnitBlock`, `UnitBlockCreateRequest`, `UnitBlockListResponse`.
- New: `repull.groupHolds` — `list()`, `create()`, `get()`, `delete()` (`/v1/group-holds`, `/v1/group-holds/{id}`); types `GroupHold`, `GroupHoldCreateRequest`, `GroupHoldListResponse`, `InventoryDeleted`.
- New: `inventory` (`InventoryCapabilities`) on listing, reservation and connect-status capabilities; `multiUnit` / `groupHoldBooking` on `capabilities.reservations`.
- Regenerated from the live spec.

## 0.2.74 — 2026-12-02

- New: `pricingSource` (`"website" | "listing"`) on `Quote` from `GET /v1/quotes`. A workspace with no booking website now gets a quote priced from the listing's own rates, fees and taxes (`pricingSource: "listing"`, `websiteId: null`) instead of `422 quote_unavailable`. `websiteId` is now `string | null`.
- `guests` on `GET /v1/quotes` documented: omit it to price the stay without a capacity check.
- Regenerated from the live spec.

## 0.2.73 — 2026-12-01

- New: `country` (ISO 3166-1 alpha-2) and `address` (`PostalAddress`) on the reservation's `primaryGuest`. Both nullable; Booking.com reports them for the booker.
- Regenerated from the live spec.

## 0.2.72 — 2026-12-01

- New: `POST /v1/reservations/{id}/confirm` — confirm (reinstate) a reservation cancelled in Repull; `confirmedIn` on `reservation.updated`.
- Regenerated from the live spec (automated spec refresh).

## 0.2.71 — 2026-12-01

- Cancel a channel booking in Repull only (`scope: "repull"` on reservations cancel); `cancelledIn` on `reservation.cancelled`.
- Regenerated from the live spec (automated spec refresh).

## 0.2.70 — 2026-12-01

- Regenerated from the live spec (automated spec refresh).

## 0.2.69 — 2026-11-30

- New: `GET /v1/sandbox`
- New: `POST /v1/sandbox`
- Regenerated from the live spec (automated spec refresh).

## 0.2.68 — 2026-11-28

- Removed (no longer in the API): `POST /v1/migrations/channex`
- Regenerated from the live spec (automated spec refresh).

## 0.2.67 — 2026-11-27

- Regenerated from the live spec (automated spec refresh).

## 0.2.66 — 2026-11-26

- Regenerated from the live spec (automated spec refresh).

## 0.2.65 — 2026-11-24

- New: tiket.com channel — 16 operations: properties and room types, rates / availability / restrictions read and write (by property or by listing, read back after every write), reservations as tiket.com sent them, content, room mapping, full calendar sync and property setup; `POST /v1/listings/{id}/publish/tiket`; and the tiket.com Connect steps (claim a Hotel ID, list rooms, map rooms). SDK: `repull.channels.tiket` (`properties.list/get/rooms`, `availability.get/update`, `listings.map/getPricing/updatePricing`, `reservations.list`, `content`, `sync`, `setup`), `repull.listings.publishToTiket`, `repull.connect.tiket.create/status`. Types: `TiketProperty`, `TiketAriDay`, `TiketAriUpdate`, `TiketAriWriteResponse`, `TiketReservation`, … from `@repull/types`.
- `Reservation.source` / `platform` and `GET /v1/properties?channel=` accept `tiket`.
- tiket.com children rates are paused at tiket.com's request: a rates write that includes `childPrices` returns 422 and nothing is sent.
- Fix: the `Reservation.source` / `platform` type lists `'booking'` for Booking.com (was `'booking.com'`, which the API never returns).
- Docs: tiket.com room type codes (`roomBookingId` from `GET /v1/connect/tiket/rooms`, `roomTypeCode` elsewhere) are free-form strings, kept exactly as tiket.com sends them.

## 0.2.64 — 2026-11-24

- Regenerated from the live spec (automated spec refresh).

## 0.2.63 — 2026-11-24

- New: `HospitableWebhook` schema and a `webhook` field on `Connection`, `ConnectStatus` and the `POST /v1/connect/hospitable/credentials` response: the URL the host adds in Hospitable for instant updates.
- Regenerated from the live spec (automated spec refresh).

## 0.2.62 — 2026-11-24

- Regenerated from the live spec (automated spec refresh).

## 0.2.61 — 2026-11-23

- New: `GET /v1/connect/pricelabs/session`
- New: `POST /v1/connect/pricelabs/key`
- Regenerated from the live spec (automated spec refresh).

## 0.2.60 — 2026-11-22

- New: `DELETE /v1/channels/vrbo/offers`
- New: `GET /v1/channels/airbnb/listings/{id}/cancellation`
- New: `GET /v1/channels/airbnb/listings/{id}/fees`
- New: `GET /v1/channels/airbnb/listings/{id}/house-rules`
- New: `GET /v1/channels/airbnb/listings/{id}/location`
- New: `GET /v1/channels/airbnb/listings/{id}/taxes`
- New: `GET /v1/channels/vrbo/listings/{id}/settings`
- New: `GET /v1/channels/vrbo/messaging`
- New: `GET /v1/channels/vrbo/messaging/{threadId}`
- New: `GET /v1/channels/vrbo/messaging/{threadId}/messages`
- New: `GET /v1/channels/vrbo/offers`
- New: `GET /v1/channels/vrbo/reviews`
- New: `POST /v1/channels/vrbo/messaging/{threadId}/messages`
- New: `POST /v1/channels/vrbo/offers`
- New: `POST /v1/listings/{id}/pull/vrbo`
- New: `PUT /v1/channels/airbnb/listings/{id}/cancellation`
- New: `PUT /v1/channels/airbnb/listings/{id}/fees`
- New: `PUT /v1/channels/airbnb/listings/{id}/house-rules`
- New: `PUT /v1/channels/vrbo/reviews/{id}`
- Regenerated from the live spec (automated spec refresh).

## 0.2.59 — 2026-11-21

`channels.vrbo.reservations.get(code, { options })` / `.action(code, body)` and `channels.vrbo.alterations.create(body)`: Vrbo bookings on Airbnb's reservation endpoints — accept, decline, cancel, extra charge, refund and changes, each with Vrbo's own preview (`preview: true`). `reviews.guestReview` also rates Vrbo guests (same body; Vrbo takes the ratings, not the text). `channels.vrbo.transactions.list()` / `.refresh()`: the Vrbo payout ledger (every deposit with the bookings it paid, scheduled payouts).

## 0.2.58 — 2026-11-21

- SDK: `repull.channels.vrbo.listings` now uses the same names and verbs as `repull.channels.airbnb.listings`: `descriptions` (`list`, `update` — with `locale` for a language — and `delete(id, locale)`), `details`, `permits`, `checkinGuide`, `checkoutGuide`, `safetyDisclosures`, `amenities.list`; `photos.add` / `update` / `delete` / `order` / `setCover`; `rooms.add` / `update(id, roomId, body)` / `delete(id, roomId)`. Renamed from 0.2.56: `description` → `descriptions`, `property` → `details`, `registration` → `permits`, `welcomeGuide` → `checkinGuide`; `translations` is `descriptions` with `locale`.
- SDK: `listings.get(id, { include: 'content' })`, `listings.action` with `push()` / `unlist()` / `relist()`, `listings.map(body)`, `listings.availability.get` / `update` / `job` (the Vrbo-only calendar) and `channels.vrbo.connection()`.
- Types: regenerated from the API spec — Vrbo reads answer `{ data, dataFreshness, vrboListingNumber }` from Repull's copy (`source: 'live'` reads Vrbo now).

## 0.2.57 — 2026-11-21

- SDK: each Vrbo content section (`repull.channels.vrbo.listings.<section>`) is now its own namespace class with the route written out, so tooling that reads the SDK source can match every method to its URL. Same calls and types as 0.2.56.

## 0.2.56 — 2026-11-21

- SDK: `repull.channels.vrbo.listings` — `list()`, `content.get(id, { sections })` and one namespace per Vrbo content section (`description`, `property`, `story`, `additionalInfo`, `translations`, `photos`, `amenities`, `rooms`, `location`, `houseRules`, `bookingSettings`, `cancellation`, `fees`, `pricing`, `rates`, `paymentTerms`, `protection`, `taxes`, `registration`, `welcomeGuide`), each with `get` / `update`; `videos.list` / `add` / `delete`.
- SDK: `repull.listings.publishToVrbo(id, body)` and `getVrboPublishJob(id, jobId)` — create a listing on Vrbo or push content onto a linked one.
- Types: `VrboListingContentResult`, `VrboListingListResponse`, `VrboPublishRequest`, `VrboPublishJobStarted`, `VrboPublishJob`, plus `OperationResponse` / `OperationRequestBody` / `OperationQuery` helpers.
- New: `DELETE /v1/channels/vrbo/listings/{id}/videos`
- New: `GET /v1/channels/vrbo/listings/{id}/additional-info`
- New: `GET /v1/channels/vrbo/listings/{id}/amenities`
- New: `GET /v1/channels/vrbo/listings/{id}/booking-settings`
- New: `GET /v1/channels/vrbo/listings/{id}/cancellation`
- New: `GET /v1/channels/vrbo/listings/{id}/content`
- New: `GET /v1/channels/vrbo/listings/{id}/description`
- New: `GET /v1/channels/vrbo/listings/{id}/fees`
- New: `GET /v1/channels/vrbo/listings/{id}/house-rules`
- New: `GET /v1/channels/vrbo/listings/{id}/location`
- New: `GET /v1/channels/vrbo/listings/{id}/payment-terms`
- New: `GET /v1/channels/vrbo/listings/{id}/photos`
- New: `GET /v1/channels/vrbo/listings/{id}/pricing`
- New: `GET /v1/channels/vrbo/listings/{id}/property`
- New: `GET /v1/channels/vrbo/listings/{id}/protection`
- New: `GET /v1/channels/vrbo/listings/{id}/rates`
- New: `GET /v1/channels/vrbo/listings/{id}/registration`
- New: `GET /v1/channels/vrbo/listings/{id}/rooms`
- New: `GET /v1/channels/vrbo/listings/{id}/story`
- New: `GET /v1/channels/vrbo/listings/{id}/taxes`
- New: `GET /v1/channels/vrbo/listings/{id}/translations`
- New: `GET /v1/channels/vrbo/listings/{id}/videos`
- New: `GET /v1/channels/vrbo/listings/{id}/welcome-guide`
- New: `POST /v1/channels/vrbo/listings/{id}/videos`
- New: `PUT /v1/channels/vrbo/listings/{id}/additional-info`
- New: `PUT /v1/channels/vrbo/listings/{id}/amenities`
- New: `PUT /v1/channels/vrbo/listings/{id}/booking-settings`
- New: `PUT /v1/channels/vrbo/listings/{id}/cancellation`
- New: `PUT /v1/channels/vrbo/listings/{id}/description`
- New: `PUT /v1/channels/vrbo/listings/{id}/fees`
- New: `PUT /v1/channels/vrbo/listings/{id}/house-rules`
- New: `PUT /v1/channels/vrbo/listings/{id}/location`
- New: `PUT /v1/channels/vrbo/listings/{id}/payment-terms`
- New: `PUT /v1/channels/vrbo/listings/{id}/photos`
- New: `PUT /v1/channels/vrbo/listings/{id}/pricing`
- New: `PUT /v1/channels/vrbo/listings/{id}/property`
- New: `PUT /v1/channels/vrbo/listings/{id}/protection`
- New: `PUT /v1/channels/vrbo/listings/{id}/rates`
- New: `PUT /v1/channels/vrbo/listings/{id}/registration`
- New: `PUT /v1/channels/vrbo/listings/{id}/rooms`
- New: `PUT /v1/channels/vrbo/listings/{id}/story`
- New: `PUT /v1/channels/vrbo/listings/{id}/taxes`
- New: `PUT /v1/channels/vrbo/listings/{id}/translations`
- New: `PUT /v1/channels/vrbo/listings/{id}/welcome-guide`
- Regenerated from the live spec (automated spec refresh).

## 0.2.55 — 2026-11-20

- Regenerated from the live spec (automated spec refresh).

## 0.2.54 — 2026-11-19

- New: `GET /v1/listings/{id}/ical`
- Regenerated from the live spec (automated spec refresh).

## 0.2.53 — 2026-11-18

- Regenerated from the live spec (automated spec refresh).

## 0.2.52 — 2026-11-17

- Regenerated from the live spec (automated spec refresh).

## 0.2.51 — 2026-11-16

- Regenerated from the live spec (automated spec refresh).

## 0.2.50 — 2026-11-14

- Regenerated from the live spec (automated spec refresh).

## 0.2.49 — 2026-11-13

- New: `POST /v1/connections/{id}/imports`
- Regenerated from the live spec (automated spec refresh).

## 0.2.48 — 2026-11-12

- New: `POST /v1/workspaces/{workspaceId}/deactivate`
- New: `POST /v1/workspaces/{workspaceId}/reactivate`
- Regenerated from the live spec (automated spec refresh).

## 0.2.47 — 2026-11-12

- Regenerated from the live spec (automated spec refresh).

## 0.2.46 — 2026-11-11

- Message webhooks (`reservation.message.received`, `reservation.message.sent`, `reservation.message.updated`) now type every field they deliver: `externalThreadId`, `listingId`, `channel`, `messageId`, `externalMessageId`, `confirmationCode`, `direction`, `senderType`, `senderName`, `senderAvatar`, `translatedBody`, `isAutomated`, `aiGenerated`, `status` and `revision`. `threadId` is the numeric conversation id as a string (the old example showed `thr_…`); `reservationId` can be null.
- Regenerated from the live spec.

## 0.2.45 — 2026-11-11

- New: `repull.reservations.summary()` (`GET /v1/reservations/summary`) — bookings, nights, revenue, payout, average nightly rate, occupancy and cancellations for a period, optionally grouped by `month`, `listing` and/or `channel`. `as_of` gives a like-for-like pace comparison with last year.
- Reservation `listingName`: the listing's name next to its id, on list, get and reservation webhooks.
- Regenerated from the live spec (also picks up the latest listing, markup and message changes).

## 0.2.44 — 2026-11-08

- Booking.com: `PUT /v1/channels/booking/availability` with `type: "derived-pricing"` now has a typed item, `BookingDerivedPricingUpdate`: `roomId`, `rateId`, `leadingOccupancy` and `occupancies[]` (`BookingOccupancyRule`: `persons`, `additional` or `percentage`, `round`). The response is `BookingDerivedPricingWriteResponse`, with the rules read back from Booking.com. A restriction-only `availability` write returns `BookingRestrictionWriteResponse`, which includes a read-back.
- Booking.com restrictions: `maxStay`/`maxStayArrival` are 0–90 and `minStay`/`minStayArrival` are 0–91. A value outside that range returns `422 restriction_out_of_range`.
- `GET /v1/channels/booking/properties/{id}/rooms`: rates carry `occupancyPricing`. Verification reports carry `rowsOmitted`. Regenerated from the live spec.

## 0.2.43 — 2026-11-06

- Conversations: `POST /v1/conversations/{id}/messages` takes an optional `account` — on Airbnb, send as exactly that connected account (the listing's owner or one of its co-hosts). Never swapped for another account: if it is disconnected or not on the listing, nothing is sent and the error says why.
- Conversations and listings carry `airbnbAccess` (new `AirbnbAccess` model): `defaultAccount` — the account that sends when none is named — and `accounts[]` with `account`, `name`, `role` (owner/cohost), `state` (connected/disconnected/never_connected) and `disconnectedAt`. `AirbnbAccess` is exported from `@repull/sdk` and `@repull/types`. Regenerated from the live spec.

## 0.2.42 — 2026-11-05

- Listings: `GET /v1/listings/{id}` returns `latitude` and `longitude` — the map pin in decimal degrees, as strings (null when the listing has no coordinates).
- Conversations: `account` is now documented on `GET /v1/conversations/{id}`. Regenerated from the live spec.

## 0.2.41 — 2026-11-03

- Availability: each day on a listing with units (Cloudbeds/Mews room type, Guesty multi-unit listing) carries `units: [{ id, available }]` — which unit is free that night.
- Listings: `parent` on a unit of a Guesty multi-unit listing; `units[].listingId` (the unit's own listing).

## 0.2.40 — 2026-11-03

- Channel health `status` can now be `unknown`: the health numbers could not be read at that moment (HTTP 200, `message` gives the reason). Regenerated from the live spec.

## [0.2.39] - 2026-10-31

### Added
- `Reservation.accessCodes` (`ReservationAccessCode[] | null`): door codes from the PMS's lock manager (Guesty Locks Manager) — `code`, `type` (`guest` / `backup` / `other`), `status`, `validFrom`, `validUntil`, `locks`, `source`, `updatedAt`. `null` when codes are not read for the reservation. `ReservationAccessCode` is exported from `@repull/types`.
- `Reservation.pmsReservationId`: the PMS's own reservation id (e.g. Guesty `_id`).
- `ListingChannel.account` and `listings` on `account.disconnected` payloads.

### Changed
- Types regenerated from the live spec.

## [0.2.38] - 2026-10-23

### Added
- Listing expansions: `listings.list({ include: 'rooms,policies,rules,pricing,fees,taxes,photos' })` and `listings.get(id, { include: '...' })` (`get` gains an `include` option; comma-separated, combinable with `content` / `details`). `Listing` gains `rooms`, `policies`, `rules`, `pricing`, `fees`, `taxes` and `photos`. Fees and taxes carry `chargedPer` (`stay`, `night`, `guest`, `guest_night`); rules carry `allowsBookingRequests` and `instantBook`.
- Type exports: `ListingRoom`, `ListingPolicies`, `ListingRules`, `ListingPricingSettings`, `ListingFee`, `ListingTax`, `ListingContentPhoto`, `ChargePer`.

### Changed
- Regenerated from the live spec (also picks up `POST /v1/migrations/channex` and the `booking.unacknowledged`, `channel.degraded`, `channel.sync.failed` and `reservation.thread.assigned` webhook events).

## [0.2.37] - 2026-10-22

### Added
- `Property.addressDetails` (`PostalAddress`: `line1`, `line2`, `city`, `state`, `postalCode`, `countryCode`) on `properties.list` and `properties.get`. `line2` carries the apartment / unit number. `address` (string) and `city` are unchanged.
- `Listing.address` gains `line1`, `line2`, `state`, `postalCode`, `countryCode` next to `street` and `city`.
- `PostalAddress` type export.

### Changed
- Regenerated from the live spec (also picks up the Plum Guide channel hidden until certified, and `calendar.updated` removed from webhook events).

## [0.2.36] - 2026-10-16

### Added
- Listing promotions — Airbnb and Booking.com in one model: `repull.listings.promotions` (`list`, `catalog`, `create`, `get`, `update`, `delete`, `refresh`, `bulk`) and the `Promotion*` types. Guide: https://repull.dev/docs/promotions
- `listing.updated` area `promotions`.
- `promotionType` on reservation discount lines produced by an Airbnb promotion.

## [0.2.35] - 2026-10-16

### Added
- `connect.imports(handle)` — `GET /v1/connections/{id}/imports`, an account's import runs. `Connection.import` carries the latest run. New types `AccountImport`, `AccountImportStage`, `AccountImportCounts`; webhook events `account.import.started`, `account.import.completed`, `account.import.failed`.
- Types for Airbnb resolutions (`/v1/channels/airbnb/resolutions`) and `GET /v1/transactions/{id}/statement`.

Regenerated from the live spec.

## [0.2.34] - 2026-10-15

- Docs, type comments and the components' empty-state copy: Repull-only branding.

## [0.2.33] - 2026-10-14

Regenerated against the live `https://api.repull.dev/openapi.json`:

- Reservations (`Reservation` and the `ReservationWebhookObject` on every `reservation.*` webhook) now carry `conversationId`, `externalThreadId` and `inquiryId`: the conversation the booking belongs to (the same id from inquiry through pre-approval to the confirmed booking) and the inquiry it came from.
- Reservations also carry `guestNotes`: what the guest wrote with the booking (on Booking.com, the estimated arrival time and special requests).
- Picks up any other spec changes since the previous release.

## [0.2.31] - 2026-10-13

Regenerated against the live `https://api.repull.dev/openapi.json`:

- `repull.hotels.list()` / `repull.hotels.get(id)` — new, call `GET /v1/hotels` and `GET /v1/hotels/{id}`: hotels and their room types, with room counts. Listings carry `kind`, `hotel` and `unitCount`.
- `repull.workspaces.list({ externalRef?, limit?, cursor? })` — new, calls `GET /v1/workspaces`: the customer workspaces your account has opened.
- `repull.billing.get()` — new, calls `GET /v1/billing`: plan, request limits, usage this period and `manageUrl`.
- New type aliases: `Hotel`, `HotelListResponse`, `HotelDetail`, `Workspace`, `WorkspaceListResponse`, `Billing`.
- `POST /v1/connect` accepts `includeRequestOnly`; Zeevou and RentalReady Connect callbacks.

## [0.2.30] - 2026-10-03

Regenerated against the live `https://api.repull.dev/openapi.json` — the PMS API surface for connected Guesty and Hostaway accounts:

- `repull.guests.update(id, body, { idempotencyKey? })` — new, calls `PATCH /v1/guests/{id}`: change a guest's `firstName`, `lastName`, `email`, `phone` or `language`. A guest linked to a connected PMS is changed there first; `pms` on the response lists each PMS written to. Hostaway has no guest API and answers `422 pms_write_unsupported`.
- `repull.guests.create` accepts `provider` to also create the guest in a connected PMS; the response's `pms.externalId` is its id there.
- `repull.reviews.reply` returns `pms` — the PMS the reply went through, for reviews read from one.
- New type aliases: `GuestUpdateRequest`, `GuestUpdateResponse`, `PmsCapabilities` (`capabilities.pms` on `GET /v1/listings/{id}` and `GET /v1/connect/{provider}`).
- `Review.pms`, `ListingContentUpdateResponse.pms` (per-section PMS outcome), and `SendMessageRequest.channel` widened to `string` (a PMS's own channel names on PMS-relayed conversations).

## [0.2.29] - 2026-10-03

Regenerated against the live `https://api.repull.dev/openapi.json`:

- `repull.connect.track` — new Track (TRACK Hospitality Software) connect namespace. `submitCredentials({ credentials: { domain, apiKey, apiSecret, keyType?, authMode?, hmacRealm?, secretIsBase64?, paymentTypeId?, moveReasonId? } })` calls `POST /v1/connect/track/credentials`; `status()` and `disconnect()` as on other providers.
- New type aliases: `TrackCredentialsRequest`, `TrackCredentialsResponse`; `'track'` added to `RepullProvider`.
- New spec operations in `@repull/types`: `recheckBookingExtranetLogin` (`POST /v1/connect/booking-extranet-login/recheck`) and `resumeConnect` (`GET /v1/connect/resume`).
- Track listed in the per-PMS reservation write tables; `starter` tier documented as unlimited active listings.

## [0.2.28] - 2026-10-02

Regenerated against the live `https://api.repull.dev/openapi.json`:

- `repull.reservations.quote(body)` — `POST /v1/reservations/quote`: price a stay and check availability in the PMS that manages the listing, without booking. `available: false` is an answer; read `restrictions`.
- `repull.reservations.create` — new PMS booking fields `adults`, `children`, `notes`, `totalPrice`, `unitId`, `status` (`confirmed` / `tentative`), `sendConfirmationEmail`.
- Reservation write responses (create / update / cancel) carry a `pms` block describing what the PMS did.
- `capabilities.reservations` on listing and connection responses (`create`, `change`, `cancel`, `quote`…).
- Connections expose `action` and `fixUrl`; Smoobu credentials accept `apiSecret`; new error codes (`pms_not_linked`, `pms_write_unsupported`, …).
- New type aliases: `ReservationQuoteRequest`, `ReservationQuoteResponse`, `ReservationPmsOutcome`, `ReservationCapabilities`, `ConnectionAction`.

**Type change (patch release):** reservation, listing and guest `id`s on reservation write responses (`id`, `listingId`, `guestId`) are now typed as `string`, where they were `number`. The API has always returned them as strings; code that compared them to numbers needs a `String(...)`/`Number(...)`.

## [0.2.21] - 2026-09-25

Regenerated against the live `https://api.repull.dev/openapi.json`:

- `GET /v1/listings/{id}/markups` and `PUT /v1/listings/{id}/markups` — a listing's markup per channel (Airbnb per listing, Booking.com per property), as a percentage; prices are re-sent to the channel on change.
- The `markup` field on Airbnb connections and Booking.com properties is documented as a fraction (`"0.35"` = +35%).
- `/v1/properties` is documented as the older name for `/v1/listings`.

## [0.2.20] - 2026-09-25

Regenerated against the live `https://api.repull.dev/openapi.json`:

- `Reservation.statusDetail` now says how every `cancelled` reservation ended: `declined`, `request_expired`, `request_voided`, `verification_failed`, `hold_voided`, `cancelled_by_guest`, `cancelled_by_host`, `cancelled_by_platform` — the same on `GET /v1/reservations` and in reservation webhooks.

## [0.2.19] - 2026-09-24

Regenerated against the live `https://api.repull.dev/openapi.json` (210 operations):

- `POST /v1/channels/booking/listings/map` — map a Booking.com room to a listing with an API key; the property's reservations import automatically.
- `/v1/channels/booking/content` rebuilt on Booking.com's Property Management APIs — types `photos`, `facilities`, `description`, `settings`, `policies`, `licences`, `checkin_methods`, `contacts`.
- `/v1/channels/booking/setup` — `check-readiness` and `advance` return `blockers`; `create-property` accepts `contact`.
- `PUT /v1/listings/{id}/content` — `rooms` (with beds) and `checkoutTasks`; `weeklyDiscount`/`monthlyDiscount` are percentages.
- `GET /v1/channels/booking/availability` and `…/listings/{id}/pricing` read per room by default.

## v0.2.18 — 2026-09-24

Regenerated against the live `https://api.repull.dev/openapi.json` (202 → 209 operations).

### Additive
- **Repull Migrate** — `repull.migrations`: `list`, `get`, `report`, `channelMap`, `import`, `cutoverCheck`,
  `cutover`, `delete`.
- `repull.workspace(workspaceId)` — a client that acts on a workspace your workspace created through Repull
  Migrate (sends `X-Workspace-Id`); also available as the `workspaceId` constructor option.
- `connect.createSession` accepts `purpose: 'migrate'`, `workspace`, `copy`, `scope` — and `locale`, which the
  API always accepted but this method did not forward.
- Types: `Migration`, `MigrationReport`, `MigrationChannelMap`, `MigrationCutoverCheck`, `MigrationImportRun`,
  `MigrationCompletedEvent`, `MigrationFailedEvent`, …; `ConnectProvider.migrationCapabilities`.

### Changed
- Airbnb permits write takes Airbnb's submission shape (`flow_slug` + `answers` keyed by `answer_key`).
- Default User-Agent now reports the real version (it still said 0.2.16).

### Removed
- Atlas health endpoint types (endpoint retired).

## v0.2.17 — 2026-09-23

Regenerated `@repull/types` against the live spec (199 → 202 operations, none
removed) and extended the facade to cover listing market state and
Booking.com unlist/relist. Purely additive.

### Added

- **`repull.listings.offline(id, { hotelId? })`** and
  **`repull.listings.online(id, { hotelId? })`** —
  `POST /v1/listings/{id}/offline|online`. Take a listing off sale, or put it
  back, on every connected channel in one call.

  This is **not** the same as deactivating a listing in Repull, and the two get
  confused because both sound like removal:

  | | `listings.offline(id)` | `listings.setActive(id, false)` |
  |---|---|---|
  | The guest-facing listing | **Stops taking bookings** | Stays live and keeps selling |
  | Billing and plan limits | Unchanged | No longer billed, no longer counts toward the cap |
  | API access to the listing | Unchanged | `403 listing_inactive` until reactivated |

  The answer is **per channel item**: a listing can sit on several Airbnb
  connections and a Booking.com property at once, they fail independently, and
  a partial result is the ordinary outcome — read each `channels[].ok`, not
  just the absence of a thrown error. `online` is not the mirror image of
  `offline`: it re-syncs the true calendar rather than opening everything, so
  genuinely blocked dates stay blocked. It also goes through the
  channel-publish gate, so on a lapsed subscription `offline` still works and
  `online` throws `402 payment_required`.
- **`repull.channels.booking.properties.unlist(id, { hotelId? })`**,
  **`.relist(id, { hotelId? })`** and the underlying **`.action(id, body)`** —
  `POST /v1/channels/booking/properties/{id}`, where `id` is a **Repull listing
  id**, not a Booking.com hotel id. Booking.com has no unlist, so this is an
  availability write. Pass `hotelId` when the listing maps to several
  Booking.com properties, or the call is refused with
  `409 ambiguous_booking_mapping` and nothing is written.
- **Types** — `ListingMarketStateRequest`, `ListingMarketStateResponse`,
  `ChannelMarketStateItem`, `BookingPropertyActionRequest`,
  `BookingPropertyActionResponse` and `BookingPublishResult` are now exported
  as convenience aliases from `@repull/types` and re-exported from
  `@repull/sdk`.
- **Generated surface** (`@repull/types`) — `POST /v1/channels/booking/setup`
  gains the `create-property`, `add-room`, `add-unit` and `advance` actions;
  `ListingCreateRequest` gains `roomTypeCategory`, `propertyTypeCategory` and
  `postalCode`; `ListingContentUpdateRequest.address` gains `state` and
  `postalCode`; `ListingPublishStatusChannel` gains `pushError`;
  `ListingPublishStatusConnection` gains `lockedFields`;
  `ListingPublishStatusResponse` gains `addressReadiness`;
  `AirbnbPublishResult` gains `live` and `warnings`; the error envelope gains
  `previous_code`.

### Changed

- `ListingPublishResponse` is now `ListingPublishBookingResponse` (the type
  behind `POST /v1/listings/{id}/publish/booking`); the old name is gone.

## v0.2.16 — 2026-09-22

Regenerated `@repull/types` against the live spec (191 → 199 operations, none
removed) and extended the facade to cover Airbnb inquiries, pre-approvals,
special offers, booking-request accept/decline and message attachments.
Purely additive.

### Added

- **`repull.inquiries.list({ status?, listing_id?, conversation_id?, limit?, cursor? })`** —
  `GET /v1/inquiries`. `status` defaults to `open` server-side; pass `'all'`
  for every state.
- **`repull.conversations.preApprove(id, { blockInstantBooking? })`** —
  `POST /v1/conversations/{id}/pre-approval`. Read `expiresAt` for when the
  pre-approval lapses.
- **`repull.conversations.specialOffers.create / get / withdraw`** —
  `POST /v1/conversations/{id}/special-offers`, `GET`/`DELETE
  .../special-offers/{offerId}`. `totalPrice` is the whole-stay total in the
  listing's Airbnb currency.
- **`repull.channels.airbnb.offers.get(offerId)`** —
  `GET /v1/channels/airbnb/offers?offerId=`, a live Airbnb read by Airbnb id.
- **`repull.reservations.accept(id)` / `repull.reservations.decline(id, { reason, message })`** —
  `POST /v1/reservations/{id}/accept|decline` for a pending Airbnb booking
  request (`status: 'pending'`, answer before `respondBy`).
- **`attachments` on `repull.conversations.send`** — up to 5 files by public
  `https://` URL. Per-channel limits are documented on `SendMessageRequest`.
- **Types**: `Inquiry`, `InquiryListResponse`, `ConversationPreApproval(Request)`,
  `SpecialOffer`, `SpecialOfferCreateRequest`, `SpecialOfferWithdrawResponse`,
  `AirbnbOffer`, `ReservationDeclineRequest`, `ReservationRequestResponse`,
  `SendMessageAttachment`, `SentAttachment`, `WebhookEvent`, `WebhookEventType`,
  `InquiryWebhookObject`, and the new webhook envelopes `InquiryCreatedEvent`,
  `InquiryUpdatedEvent`, `ReservationRequestCreatedEvent`,
  `ReservationRequestUpdatedEvent` (`inquiry.created/updated`,
  `reservation.request.created/updated`).
- `Reservation` gains `statusDetail` (`request_expired`) and `respondBy`.

## v0.2.15 — 2026-09-18

Regenerated `@repull/types` against the live spec (175 → 191 operations, none
removed) and extended the hand-written facade to cover the new Airbnb listing
content surface. Purely additive — nothing was renamed or removed.

### Added

- **`repull.listings.pullFromAirbnb(id, { airbnbConnectionId? })`** —
  `POST /v1/listings/{id}/pull/airbnb`. Reads the listing back off Airbnb and
  rewrites our stored copy from that answer. Read `refreshedFromChannel`:
  `false` means Airbnb could not be read this time and the projection ran off
  the copy we already held. `sections` lists what changed; rate-limited per
  listing, so calling again before `nextPullAvailableAt` throws a 429.
- **`repull.channels.airbnb.listings.bookingSettings.get / update`** —
  `GET`/`PUT .../booking-settings`. Instant Book, check-in/check-out windows,
  advance notice, and the cancellation policy including the non-refundable
  option. The update is partial; an unknown field is refused with `422` rather
  than silently dropped. The response's `applied` names the upstream groups
  actually written.
- **`repull.channels.airbnb.listings.details.get / update`** —
  `GET`/`PUT .../details`. Property type, room type, quiet hours, check-in
  method. The read carries `lockedFields`: the attributes Airbnb manages on an
  established listing and will not let you change.
- **`repull.channels.airbnb.listings.descriptions.list / update`** —
  `GET`/`PUT .../descriptions`. Airbnb keeps a separate description per locale,
  so `locale` is required on the write.
- **`repull.channels.airbnb.listings.photos.update / order / setCover`** —
  `PATCH .../photos`, `PUT .../photos/order`, `PUT .../photos/cover`, plus
  `photos.list`. `sortOrder` is a relative sort key, not an address, so a
  reorder response includes photos you did not name.
- **`repull.channels.airbnb.listings.rooms.list / update`** —
  `GET`/`PUT .../rooms`. `roomId` goes on the query string, as the API declares
  it; `beds` REPLACES the room's whole sleeping arrangement.
- **`repull.channels.airbnb.listings.amenities.list / update`** —
  `GET`/`PUT .../amenities`. Every entry needs `is_present`, so an amenity can
  never be a silent no-op.
- **`repull.channels.airbnb.listings.permits.list / update`** —
  `GET`/`PUT .../permits`. Pass `{ source: 'live' }` on the read: Airbnb
  refuses a `question_key` it did not ask for on this listing.
- **`repull.channels.airbnb.listings.safetyDisclosures.list / update`** —
  `GET`/`PUT .../safety-disclosures`. The write is a MERGE: a type you leave
  out keeps its value, and you retract a disclosure by sending `value: false`.
- **`repull.channels.airbnb.alterations.cancel(id)`** —
  `POST /v1/channels/airbnb/alterations/{id}/cancel`, to withdraw an alteration
  you raised yourself.
- New `@repull/types` aliases for all of the above, plus `AirbnbPhotoPosition`,
  `AirbnbSafetyDisclosure`, `AirbnbContentWriteResponse`, `AirbnbListingDetails`,
  `ListingPullAirbnbRequest` and `ListingPullResponse`. `operations` is now
  re-exported from `@repull/types` alongside `components` and `paths` — the
  Airbnb content surface is declared inline in the spec, so these aliases are
  derived from the generated `operations` map rather than hand-written.

### Changed

- **`listings.list` and `channels.airbnb.listings.list` now take `include`** —
  the facade never exposed the parameter before. `thumbnail` is newly supported
  by the API on both (it guarantees `thumbnailUrl` on every row, and on
  `/v1/listings` it is the only expansion that applies to inactive listings);
  `content` / `details` and `amenities` respectively were already there.
- **`channels.airbnb.listings.list` now takes `account_id`** — scope the read to
  one connected Airbnb account (the host id from
  `connect.airbnb.status().accounts[].externalAccountId`). With it,
  `dataFreshness.accounts[]` holds exactly that account. Again an existing API
  parameter the facade did not surface.
- `AirbnbConnection` gains `syncCategory` (`sync_all` /
  `sync_rates_and_availability` / `none`), `writable`, `lockedFields`,
  `accountId`, `accountName` and `hostName`. Airbnb authorises sync one listing
  at a time, so a connected account can still hold listings it will not accept
  writes for — `none` means every write is refused with
  `403 listing_not_api_connected`.
- `AirbnbDataFreshness` gains `accounts[]`, a per-account verdict. With several
  connected accounts, one disconnected host no longer condemns the other's rows:
  `stale` stays `false` and `reason` becomes `partial_account_staleness`.
- `Reservation` gains stay terms — `checkInTime` / `checkOutTime`, local `HH:MM`
  in the property's own timezone, on both the REST reads and the webhook
  payloads.
- New error code `listing_not_api_connected` (403), declared on the Airbnb write
  routes and carried through the existing `RepullError.code`. The Airbnb
  failure codes `airbnb_rejected`, `connection_reauth_required` and
  `airbnb_rate_limited` now cover the content routes too.
- `AirbnbPublishResult` is now a typed result carrying `published`, `sections`,
  `lockedFields`, `errors` and `reason`.

### Note on content writes

A `200` from the content endpoints is **not** proof the change landed: Airbnb
locks host-managed fields on established listings and answers 200 while applying
nothing for them. `details` and `descriptions` return `blockedFields` (`[]` is
what a landed write looks like); the others return `stored`, which says whether
our own copy was brought in line.

## v0.2.14 — 2026-09-15

Regenerated `@repull/types` against the live spec (174 → 175 operations) and
updated the hand-written facade to match.

### Added

- **`repull.listings.setStatus({ listingIds, active })`** — `POST /v1/listings/status`,
  activate or deactivate up to 500 listings in one all-or-nothing call. Returns
  `{ active, updated, unchanged }` (`ListingStatusBatchResponse`).
- **`disconnect({ accountId })`** on `connect.airbnb`, `connect.booking`,
  `connect.vrbo`, `connect.plumguide`, and `connect.disconnect(provider, { accountId })`
  — sent as the `accountId` query param to `DELETE /v1/connect/{provider}`. Required
  when a workspace has more than one account for the provider. Now typed as
  `ConnectDisconnectResponse` (`{ disconnected, provider, accountId, listingsDeactivated }`)
  instead of `unknown`. The disconnected account's listings are deactivated, not deleted.
- **`ConnectStatus.accounts[]`** (`ConnectAccount`) — every Airbnb account the workspace
  has connected; pass `externalAccountId` as `accountId` to disconnect one.
- **`RepullError.listingIds`** — populated on the new `403 listing_inactive` error, which
  83 operations now declare (`components.responses.ListingInactive`).
- New `@repull/types` aliases: `ListingStatusBatchRequest`, `ListingStatusBatchResponse`,
  `ConnectDisconnectResponse`, `ConnectAccount`.

### Changed

- **`connect.airbnb.create()` no longer sends `accessType: 'full_access'` when you omit
  it.** The API now locks the consent screen to whatever tier is sent, so the old
  default silently took the tier choice away from the host. Pass `accessType`
  explicitly to keep the previous behaviour.
- **Lists default to active listings.** `listings.list` accepts
  `status: 'active' | 'inactive' | 'archived' | 'all'` and `properties.list` accepts
  `status: 'active' | 'inactive' | 'all'`. Inactive rows carry identity fields only,
  and reading or writing an inactive listing returns `403 listing_inactive`.
- **Airbnb calendar writes** (`PUT /v1/channels/airbnb/listings/{id}/pricing` and
  `/availability`) gain `busy_subtype`, stricter validation (unknown fields such as
  `price` instead of `daily_price` are refused with `422 invalid_params`), and new
  error responses: `422 airbnb_rejected`, `403 connection_reauth_required`,
  `429 airbnb_rate_limited`.

### Deprecated

- Booking.com webhooks endpoints (`GET`/`POST`/`DELETE /v1/channels/booking/webhooks`)
  are deprecated and always return `403`.

## v0.2.13 — 2026-09-11

### Fixed

**Nineteen schema corrections landed on the live spec. `@repull/types` was
regenerated and one hand-written facade signature was wrong.**

Not one path or method moved — the API is still 124 paths / 174 operations —
so the old spec-freshness check printed OK straight through it while the
committed snapshot went stale. Only the shapes changed:

- **Ten fields renamed to camelCase.** The API serializer camelCases every
  key on the way out, so the spec had been declaring names the API can never
  return: `data_freshness` → `dataFreshness`, `last_synced_at` →
  `lastSyncedAt`, `fix_url` → `fixUrl`, `next_cursor` → `nextCursor`,
  `has_more` → `hasMore`, `monthly_requests` → `monthlyRequests`,
  `daily_ai_requests` → `dailyAiRequests`, `daily_ai` → `dailyAi`,
  `dynamic_pricing_listings` → `dynamicPricingListings`, `resets_at` →
  `resetsAt`.
- **Three list responses are bare arrays**, not `{ data, pagination }`:
  `BookingPropertyListResponse`, `BookingConversationListResponse`,
  `VrboListingListResponse`.
- **Four id fields are `string`, not `integer`** — the serializer stringifies
  every id key: `AirbnbAlteration.id`, `AirbnbAlteration.reservationId`,
  `AirbnbConnection.id`, `AirbnbListing.listingId`.
- **`Property.latitude` / `Property.longitude` are `string`, not `number`.**

### Changed

- **`repull.channels.airbnb.listings.list()` now returns
  `AirbnbListingListResponse` instead of `ListResponse<unknown>`.** The old
  signature was wrong in two ways: it typed the rows as `unknown`, and it
  dropped `dataFreshness` entirely — a field the API marks required on this
  endpoint. That endpoint is a pure read of the local Airbnb mirror and never
  calls Airbnb upstream, so `dataFreshness` is how you tell "this column is
  genuinely null" from "this workspace hasn't synced". Check
  `dataFreshness.stale`; when it is `true`, `dataFreshness.reason` says why
  (`never_synced`, `host_disconnected_since_<iso>`, `sync_lag_>_24h`) and
  `dataFreshness.fixUrl` is the dashboard screen that resolves it.
- **`repull.channels.airbnb.listings.get(id)` now returns `AirbnbListing`
  instead of `unknown`.**
- New `@repull/types` aliases: `AirbnbListing`, `AirbnbConnection`,
  `AirbnbDataFreshness`, `AirbnbListingListResponse`.

Nothing was removed: 227 schemas and 174 operations before and after, with
zero schema names added or dropped.

## v0.2.12 — 2026-09-11

### Added

The API gained four write operations as new methods on paths that already
existed for `GET`, so the path count is unchanged at 124 and only the
operation count moved (170 → 174). `@repull/types` was regenerated and the
hand-written facade gained a method for each:

- `repull.guests.create(body, { idempotencyKey })` — `POST /v1/guests`. Only `firstName` is required. The API matches on email/phone plus name before writing, so read `created` on the response rather than assuming a 2xx means a new record.
- `repull.reservations.create(body, { idempotencyKey })` — `POST /v1/reservations`. `platform` is limited to `direct` / `website` / `owner`; OTA reservations are owned by the channel and arrive through sync. The stay is priced by the pricing engine, not from the request.
- `repull.reservations.update(id, body, { idempotencyKey })` — `PATCH /v1/reservations/{id}`. Dates, times, guest count and a property move. A move combined with new dates is applied as ONE move so the access code is re-issued once, and it forces a confirmed `status` — read `changed` and `status` back.
- `repull.conversations.send(id, body, { idempotencyKey })` — `POST /v1/conversations/{id}/messages`. Omit `channel` to send on whichever channel the thread already uses. Check `contentRewritten`: when `true`, the channel altered the text (Airbnb strips links, emails and phone numbers) and the guest received `deliveredContent`, not `submittedContent`.

All three creating calls accept an `Idempotency-Key`, passed as
`opts.idempotencyKey`. Send a unique string per distinct request: a repeat
with the same key replays the stored response for 24 hours, a reuse with a
changed payload returns `422 idempotency_key_reused`, and a reuse while the
first request is still in flight returns `409 idempotency_key_in_use`.

New `@repull/types` aliases: `GuestCreateRequest`, `GuestCreateResponse`,
`ReservationCreateRequest`, `ReservationCreateResponse`,
`ReservationUpdateRequest`, `ReservationUpdateResponse`,
`ReservationGuestInput`, `SendMessageRequest`, `SendMessageResponse`.

## v0.2.11 — 2026-09-11

### Removed

- **Repull Studio namespace deleted from `@repull/sdk`.** `repull.studio.*` (added in v0.2.1) is gone — all ten `/api/studio/*` operations 404 on `api.repull.dev`; Studio now lives on its own infrastructure, not the public API. Types (`StudioProject`, `StudioFile`, `StudioGeneration`, `StudioDeployment`, `StudioError`) were also dropped from `@repull/types` — they'd become orphaned schema components (unreferenced by any path) once the spec's `/api/studio/*` paths were removed upstream.
- Four stub operations that previously advertised as reachable but only ever returned `501`/`404` (`POST /v1/ai`, `POST /v1/channels/airbnb/sync`, `POST /v1/channels/booking/sync`, `GET /v1/channels/vrbo/listings/{id}/pricing`) are gone from `@repull/types` — they were removed from the live spec, not just fixed.

### Added

Regenerated `@repull/types` from the live spec (89 → 124 tracked paths); 49 previously-undeclared operations are now typed, including:
- Airbnb: alterations (`accept`/`decline`), listing map/amenities/checkin-checkout guides/descriptions/quality/rooms/settings, messaging thread + message detail, offers, transactions.
- Booking.com: charges, property detail + rooms, reservations, setup, webhooks.
- Plumguide: bookings, webhooks.
- Direct-credential PMS connect for ten providers (`beds24`, `bookingsync`, `guesty`, `hospitable`, `hostaway`, `igms`, `lodgify`, `ownerrez`, `smoobu`, `vrbo`) and the Booking.com hosted-connect callback.
- Health: `/v1/health/{atlas,auth,mcp,webhooks}`, `/v1/health/channels/{channel}`.
- Listings: content, photos (list + upload-url).
- `POST /v1/availability/batch`, `GET /v1/quotes`, `POST /v1/reviews/{id}/reply`, `/v1/usage/{logs,summary,tier}`.

### Fixed

- Removed a stray `POST /v1/channels/airbnb/sync` "Bulk sync" placeholder card from the `channel-manager` demo app — that endpoint no longer exists in the API.

### Notes

- Regenerated via `pnpm codegen` (`scripts/pull-openapi.ts` + `openapi-typescript`) against `https://api.repull.dev/openapi.json`.
- Two spec defects were found and fixed upstream (prepared on `repull-api` branch `fix/reviews-reply-path-param`, not yet merged/deployed at the time of this release): (1) `POST /v1/reviews/{id}/reply` was missing its `{id}` path-parameter declaration, which fails `openapi-typescript`'s `$ref`/path validation outright; (2) 14 operations' `422` responses referenced a non-existent `#/components/responses/ValidationError` (should be `UnprocessableEntity`), a dangling `$ref` that also hard-fails codegen. This release's `openapi/v1.json` is untouched and matches the live spec byte-for-byte; `src/openapi.ts` was generated from a locally-patched copy carrying both corrections so the SDK types compile cleanly today, ahead of the upstream fix landing.

## v0.2.10 — 2026-07-26

### Added

- **Listing activation controls.** `listings.delete(id)` deactivates (excludes) a listing via `DELETE /v1/listings/{id}` — a soft toggle that frees a slot against the plan's active-listing cap, not a hard delete. `listings.setActive(id, active)` (and its `listings.update(id, { active })` alias) toggle the state via `PATCH /v1/listings/{id}`; reactivating (`active: true`) may throw `402` when it would exceed the tier cap. Both return the resulting `{ id, active }` (`ListingActiveResponse`). New `ListingActiveRequest` / `ListingActiveResponse` types exported from `@repull/types`. `POST /v1/listings` now also declares a `402` response. Regenerated `@repull/types` from the live OpenAPI spec.

## v0.2.8 — 2026-06-25

### Added

- **Dedicated Booking.com Connect namespace.** `connect.booking` is now a first-class namespace (`BookingConnectNamespace`) mirroring `connect.airbnb`. Call `connect.booking.create({ redirectUrl })` to mint a hosted Connect session (`POST /v1/connect/booking`) returning `{ url, sessionId, provider, expiresAt }` — send the user to `url` to designate Repull in their Booking.com Extranet and paste their Hotel ID. Unlike Airbnb, Booking.com takes no `accessType`. `connect.booking.status()` and `connect.booking.disconnect()` are also available.
- **`channel` filter on `properties.list(...)`.** Pass `channel: 'airbnb' | 'booking' | 'vrbo'` to `properties.list(...)` to filter to properties published on a given OTA.
- **`channels: string[]` on `Property`.** Each property now reports the OTAs/channels it is actively published on. Regenerated `@repull/types` from the live OpenAPI spec.

## v0.2.7 — 2026-06-24

### Added

- **`messaging` Airbnb Connect access scope.** `AirbnbAccessType` is now `'read_only' | 'full_access' | 'messaging'`. Pass `accessType: 'messaging'` to `connect.airbnb(...)` to request read + send-guest-message scopes only, without Airbnb's exclusive `property_management` scope — so the connection coexists with an account already linked to another PMS. Regenerated `@repull/types` from the live OpenAPI spec.

## v0.2.6 — 2026-05-15

### Added

- **`PaymentRequired` (402) response component in `@repull/types`.** New `components.responses.PaymentRequired` surfaced via `openapi-typescript` regen. The API now returns `402 Payment Required` with `error.code = "listings_limit_exceeded"` when a customer is over their tier's active-listing cap (free=5, starter=50, custom=unlimited). Unlike 429, 402 is NOT a "wait and retry" condition — `Retry-After` is not set. Recovery: `DELETE` listings to fall under the cap, or upgrade at `repull.dev/dashboard/billing`. `/v1/health`, `/v1/usage/*`, and any `DELETE` are exempt. The 402 envelope mirrors `rate_limit_exceeded` and adds `tier`, `limit`, `active_listings`, `upgrade_url`. Tracks repull-api PR #66.

## v0.2.1 — 2026-05-04

### Added — Studio routes (16 ops)

Repull Studio is now reachable from the TypeScript SDK. The `Repull` client
gains a new `studio` namespace covering all 10 paths and 16 operations:

- `repull.studio.projects.list / create / get / update / delete`
- `repull.studio.projects.files.list / upsert / delete`
- `repull.studio.projects.generations.create`
- `repull.studio.generate(...)`
- `repull.studio.deployments.list / create / get / delete / suspend / wake`

New types in `@repull/types`: `StudioProject`, `StudioFile`,
`StudioGeneration`, `StudioDeployment`, `StudioError` (re-exported from
`./openapi`).

The 16 corresponding `operations[...]` shapes are emitted by
`openapi-typescript` straight from the merged spec. `User-Agent` bumped to
`@repull/sdk/0.2.1`.

## v0.2.0 — 2026-05-02

MAJOR — canonical contract release. The api.repull.dev surface was unified end-to-end (camelCase fields, string IDs, single `{ data, pagination }` envelope, self-documenting errors, rate-limit headers). This SDK regen aligns the TypeScript types and the hand-written facade with that contract.

### Changed (breaking)
- **Pagination is canonical everywhere.** Every list endpoint now returns `{ data, pagination: { nextCursor, hasMore, total? } }`. The legacy `?offset=` walk was removed from `/v1/properties`, `/v1/reservations`, `/v1/usage-logs`, and the VRBO routes. `repull.properties.list({ offset })` and `repull.reservations.list({ offset })` no longer compile — pass `cursor: pagination.nextCursor` from the previous page instead.
- **All response field names are camelCase.** Every snake_case key flipped (`guest_id` → `guestId`, `last_message_at` → `lastMessageAt`, `unread_count` → `unreadCount`, `created_at` → `createdAt`, `next_cursor` → `nextCursor`, `has_more` → `hasMore`, etc). Query parameters retain their existing names (`check_in_after`, `listing_id`, etc) — only response payloads changed.
- **All ID fields are `string`.** `Listing.id`, `Property.id`, `Guest.id`, `Conversation.id`, `Reservation.id`, plus every foreign key (`listingId`, `guestId`, `reservationId`, `connectionId`, etc) are now string-typed. Numeric assignments will fail at compile time.
- **`POST /v1/connect/airbnb` response field rename**: `oauthUrl` → `url`. The hand-written `ConnectSession` type was updated to match — pass `session.url` to your redirect.
- **`/v1/markets` reshape**: per-city KPIs moved from `response.markets` to `response.data` (canonical envelope). Auxiliary fields (`totals`, `myListings`, `browse`, `freeMarket`, `subscriptions`, `tier`) are still siblings.
- **`/v1/markets/browse` field rename**: `pagination.total_in_filter` → `pagination.total`.
- **`/v1/reviews/{id}` envelope normalize**: now returns the bare `Review` object (the v0.1.x `{ data: Review }` wrapper was removed). `repull.reviews.get(id)` already typed it as `Review`; runtime now matches.
- **`/v1/channels/airbnb/listings` envelope**: now wraps in `{ data, pagination }` (matches the existing OpenAPI declaration). The hand-written facade typed it as `unknown` previously; it's now `ListResponse<unknown>`.
- `CursorListResponse` and `ReservationListResponse` are deprecated aliases for `ListResponse`. `CursorPagination` and `ReservationPagination` are deprecated aliases for `Pagination`. They keep v0.1.x imports compiling but will be removed in a future major.
- `ConnectStatus.id` is now `string` (was `number`).

### Added
- **New top-level `repull.listings.list / get`.** v0.1.x only exposed `repull.listings.pricing` — the `GET /v1/listings` and `GET /v1/listings/{id}` routes had no facade. They now have one, with the full filter set (`q`, `status`, `channel`, `cursor`, `limit`, `include_total`) and `xSchema` support.
- **`repull.markets.browse(query)`** — paginated `/v1/markets/browse` discovery catalog (`q`, `country`, `sort`, `cursor`, `limit`, `include_total`).
- **Self-documenting error envelope on every 4xx/5xx.** `RepullError` now exposes `fix`, `docsUrl`, `field`, `valueReceived`, `validValues`, `validParams`, `endpoint`, `didYouMean`, `retryAfter` in addition to the existing `code`, `message`, `requestId`. AI agents and humans can recover without a docs round-trip — surface `error.fix` verbatim.
- **Rate-limit headers + 429 response with `Retry-After`.** The SDK retry loop already honored `Retry-After`; the new error envelope surfaces `retryAfter` as a number on `RepullRateLimitError` for app-level handling.
- **`?include_total=true` opt-in.** Pass `include_total: true` (or `false`) on any list endpoint to control whether `pagination.total` is computed (default behavior varies per endpoint — see docs). All list method signatures now accept `include_total?: boolean`.
- **API key prefix format.** Fresh keys are `sk_test_*` / `sk_live_*`; legacy bare-hex keys still validate. The SDK accepts both.
- **`pagination.total` on every list endpoint.** Was endpoint-specific in v0.1.x; now uniform.
- **Strict query param validation.** Unknown params now return 422 with `did_you_mean` + `validParams`. The SDK surfaces them on `RepullValidationError.didYouMean` / `.validParams`.
- New types re-exported from `@repull/types`: `Listing`, `ListingChannel`, `MarketBrowseResponse`, `MarketBrowseEntry`, `MarketBrowseFeatured`, `MarketBrowseCategory`, `MarketMyListing`. The new `ListResponse<T>` is the canonical list shape.

### Migration

```ts
// v0.1.x
const res = await repull.reservations.list({ limit: 50, offset: 100 });
res.data.forEach((r) => console.log(r.id /* number */, r.guest_id /* snake */));

// v0.2.0
const res = await repull.reservations.list({ limit: 50, cursor });
res.data.forEach((r) => console.log(r.id /* string */, r.guestId /* camel */));
const next = res.pagination.nextCursor;
if (res.pagination.hasMore) {
  await repull.reservations.list({ limit: 50, cursor: next });
}

// v0.2.0 — Airbnb Connect
const session = await repull.connect.airbnb.create({ redirectUrl, accessType: 'full_access' });
window.location.href = session.url; // was session.oauthUrl

// v0.2.0 — Markets
const res = await repull.markets.list();
res.data.forEach((m) => console.log(m.city)); // was res.markets

// v0.2.0 — Listings (NEW)
const listings = await repull.listings.list({ limit: 50, q: 'Sable' });
const one = await repull.listings.get('4118');
```

## v0.1.2 — 2026-05-02

Add custom-schema CRUD endpoints + `X-Schema` header on all read endpoints. Fix `Reservation` type drift (breaking).

### Added
- `repull.schemas.list / get / create / update / delete` — full CRUD over `/v1/schema/custom` for workspace-scoped field-mapping schemas (`createCustomSchema`, `listCustomSchemas`, `getCustomSchema`, `updateCustomSchema`, `deleteCustomSchema`).
- `xSchema` per-call option on every read method (`reservations.list/get`, `conversations.list/get/messages`, `guests.list/get`, `reviews.list/get`) — forwards as the `X-Schema: <name>` request header.
- New types re-exported from `@repull/types`: `CustomSchema`, `CustomSchemaSummary`, `CustomSchemaCreate`, `CustomSchemaCreateResponse`, `CustomSchemaUpdate`, `CustomSchemaListResponse`, `CustomSchemaDeleteResponse`, `CustomSchemaMappings`.

### Changed (breaking — types only)
- `Reservation` shape now matches what `api.repull.dev` actually returns. Removed phantom fields: `propertyId`, `guestFirstName`, `guestLastName`, `guestEmail`, `guestPhone`, `guestCount`, `provider`. Real fields are `listingId`, `guestId`, `guestDetails`, `guestName`. Consumers depending on the old fields will see compile errors — that is intentional; the previous shape did not match runtime responses.

## v0.1.1

Adds `repull.conversations`, `repull.guests`, `repull.reviews` and migrates `repull.reservations.list()` to cursor pagination (legacy `?offset=` walk still works during the deprecation window).

## v0.1.0

Initial public release.
