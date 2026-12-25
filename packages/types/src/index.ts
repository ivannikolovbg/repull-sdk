// Public surface for @repull/types — re-exports the generated openapi types
// plus a small set of hand-curated convenience aliases.
//
// v0.2.0 — canonical shapes only:
//   - Pagination is always `{ nextCursor, hasMore, total? }` (camelCase).
//   - All ID fields are `string` (Listing.id, Property.id, Guest.id,
//     Reservation.id, foreign keys like listingId/guestId/reservationId).
//   - All field names are camelCase (no snake_case in response payloads).
//   - List responses always wrap in `{ data, pagination }` — no bespoke
//     shapes (`/v1/markets` no longer returns `markets`, /v1/reviews/{id}
//     no longer wraps in `{ data }`, etc.).

import type { components, operations, paths } from './openapi.js';

export type { components, operations, paths } from './openapi.js';

/** Convenience aliases over the generated `components.schemas`. */
export type Property = components['schemas']['Property'];
export type PostalAddress = components['schemas']['PostalAddress'];
export type Reservation = components['schemas']['Reservation'];
/** One door code on a reservation (`reservation.accessCodes`), from the PMS's lock manager. New in v0.2.39. */
export type ReservationAccessCode = components['schemas']['ReservationAccessCode'];
export type Listing = components['schemas']['Listing'];
export type ListingChannel = components['schemas']['ListingChannel'];
/** `airbnbAccess` on a conversation or listing — the Airbnb accounts that can act on it and which one sends by default. New in v0.2.43. */
export type AirbnbAccess = components['schemas']['AirbnbAccess'];
/** Booking.com `type: "derived-pricing"` item — occupancy rules for one rate plan. New in v0.2.44. */
export type BookingDerivedPricingUpdate = components['schemas']['BookingDerivedPricingUpdate'];
/** One occupancy rule (`persons` + `additional` or `percentage`). New in v0.2.44. */
export type BookingOccupancyRule = components['schemas']['BookingOccupancyRule'];
/** Response to a `derived-pricing` write — the rules read back from Booking.com. New in v0.2.44. */
export type BookingDerivedPricingWriteResponse = components['schemas']['BookingDerivedPricingWriteResponse'];
/** Response to a restriction-only `availability` write, with its read-back. New in v0.2.44. */
export type BookingRestrictionWriteResponse = components['schemas']['BookingRestrictionWriteResponse'];
/** `?include=rooms` — one room with its beds. New in v0.2.38. */
export type ListingRoom = components['schemas']['ListingRoom'];
/** `?include=policies` — cancellation, house rules, check-in/out, guest rules. New in v0.2.38. */
export type ListingPolicies = components['schemas']['ListingPolicies'];
/** `?include=rules` — stay rules (min/max nights, booking window, notice, preparation). New in v0.2.38. */
export type ListingRules = components['schemas']['ListingRules'];
/** `?include=pricing` — standing prices and discounts. New in v0.2.38. */
export type ListingPricingSettings = components['schemas']['ListingPricingSettings'];
/** `?include=fees` — one fee, same shape whatever channel or PMS. New in v0.2.38. */
export type ListingFee = components['schemas']['ListingFee'];
/** `?include=taxes` — one tax, same shape whatever channel or PMS. New in v0.2.38. */
export type ListingTax = components['schemas']['ListingTax'];
/** `?include=photos` — one listing photo. New in v0.2.38. */
export type ListingContentPhoto = components['schemas']['ListingContentPhoto'];
/** How often a fee or tax is charged: `stay`, `night`, `guest`, `guest_night`. New in v0.2.38. */
export type ChargePer = components['schemas']['ChargePer'];
export type ListingActiveRequest = components['schemas']['ListingActiveRequest'];
export type ListingActiveResponse = components['schemas']['ListingActiveResponse'];
/** Body of `POST /v1/listings/status` (bulk activate/deactivate, up to 500 ids). */
export type ListingStatusBatchRequest = components['schemas']['ListingStatusBatchRequest'];
/** Response of `POST /v1/listings/status` — `{ active, updated, unchanged }`. */
export type ListingStatusBatchResponse = components['schemas']['ListingStatusBatchResponse'];
/**
 * Body of `POST /v1/listings/{id}/online` and `.../offline` — optional
 * `hotelId` to disambiguate when the listing is mapped to several
 * Booking.com properties.
 */
export type ListingMarketStateRequest = components['schemas']['ListingMarketStateRequest'];
/**
 * Response of `POST /v1/listings/{id}/online` and `.../offline` —
 * `{ listingId, state, channels }`. Channels fail independently, so a partial
 * result is an ordinary outcome: check each item's `ok`.
 */
export type ListingMarketStateResponse = components['schemas']['ListingMarketStateResponse'];
/** One channel's outcome inside a `ListingMarketStateResponse`. */
export type ChannelMarketStateItem = components['schemas']['ChannelMarketStateItem'];
/** Body of `POST /v1/channels/booking/properties/{id}` — `unlist` / `relist`. */
export type BookingPropertyActionRequest = components['schemas']['BookingPropertyActionRequest'];
/** Response of `POST /v1/channels/booking/properties/{id}`. */
export type BookingPropertyActionResponse =
  components['schemas']['BookingPropertyActionResponse'];
/** Body of `PATCH /v1/channels/booking/properties/{id}/rooms/{roomId}` — rename a Booking.com room. */
export type BookingRoomRenameRequest = components['schemas']['BookingRoomRenameRequest'];
/** Response of `PATCH /v1/channels/booking/properties/{id}/rooms/{roomId}`. */
export type BookingRoomRenameResponse = components['schemas']['BookingRoomRenameResponse'];
/** Response of `GET /v1/channels/booking/properties/{id}/rooms/{roomId}/names`. */
export type BookingRoomNamesResponse = components['schemas']['BookingRoomNamesResponse'];
/** Booking.com half of a publish result. */
export type BookingPublishResult = components['schemas']['BookingPublishResult'];
/**
 * `DELETE /v1/connect/{provider}` response —
 * `{ disconnected, provider, accountId, listingsDeactivated }`.
 */
export type ConnectDisconnectResponse =
  paths['/v1/connect/{provider}']['delete']['responses'][200]['content']['application/json'];
export type Guest = components['schemas']['Guest'];
export type CalendarDay = components['schemas']['CalendarDay'];
export type Conversation = components['schemas']['Conversation'];
export type Message = components['schemas']['Message'];
export type Connection = components['schemas']['Connection'];
/** One import run of a connected account. New in v0.2.35. */
export type AccountImport = components['schemas']['AccountImport'];
export type AccountImportStage = components['schemas']['AccountImportStage'];
export type AccountImportCounts = components['schemas']['AccountImportCounts'];
/** A listing promotion on Airbnb or Booking.com. New in v0.2.36. */
export type Promotion = components['schemas']['Promotion'];
export type PromotionType = components['schemas']['PromotionType'];
export type PromotionRules = components['schemas']['PromotionRules'];
export type PromotionInput = components['schemas']['PromotionInput'];
export type PromotionCreateRequest = components['schemas']['PromotionCreateRequest'];
export type PromotionUpdateRequest = components['schemas']['PromotionUpdateRequest'];
export type PromotionCatalog = components['schemas']['PromotionCatalog'];
export type PromotionCatalogEntry = components['schemas']['PromotionCatalogEntry'];
export type PromotionCatalogField = components['schemas']['PromotionCatalogField'];
export type PromotionListResponse = components['schemas']['PromotionListResponse'];
export type PromotionRefreshResponse = components['schemas']['PromotionRefreshResponse'];
export type PromotionBulkRequest = components['schemas']['PromotionBulkRequest'];
export type PromotionBulkResponse = components['schemas']['PromotionBulkResponse'];
/** Airbnb promotion blackout-date change: `{ add?, remove? }`. New in v0.2.89. */
export type PromotionBlackoutDatesChange = components['schemas']['PromotionBlackoutDatesChange'];
/** A promotion applied to a reservation, with its exact amount. New in v0.2.89. */
export type ReservationPromotionLine = components['schemas']['ReservationPromotionLine'];
export type WebhookSubscription = components['schemas']['WebhookSubscription'];
export type AIOperation = components['schemas']['AIOperation'];
export type RepullErrorPayload = components['schemas']['Error'];
export type Review = components['schemas']['Review'];
export type Transaction = components['schemas']['Transaction'];
/** The connected account a transaction belongs to (`provider:externalAccountId`). New in v0.2.108. */
export type RecordAccount = components['schemas']['RecordAccount'];
/** Channel-specific detail on a transaction (`airbnb`, `booking`, `vrbo`, `expedia`). New in v0.2.108. */
export type TransactionDetails = components['schemas']['TransactionDetails'];
/** How fresh the stored ledger is, per account. New in v0.2.108. */
export type LedgerFreshness = components['schemas']['LedgerFreshness'];
/** One account's outcome from `POST /v1/transactions/refresh`. New in v0.2.108. */
export type LedgerRefreshAccount = components['schemas']['LedgerRefreshAccount'];
/** `GET /v1/transactions` query. New params in v0.2.108: `account`, `account_id`, `start_date`, `end_date`, `payout_id`, `confirmation_code`, `include_total`; `platform: 'expedia'`. */
export type TransactionListQuery = OperationQuery<'list_transactions'>;
/** `GET /v1/transactions` — a page of transactions plus `dataFreshness`. */
export type TransactionListResponse = ListResponse<Transaction> & { dataFreshness?: LedgerFreshness };
/** `POST /v1/transactions/refresh` body — every field optional. */
export type TransactionRefreshRequest = OperationRequestBody<'refresh_transactions'>;
/** `POST /v1/transactions/refresh` — what happened to each account. */
export type TransactionRefreshResponse = OperationResponse<'refresh_transactions'>;
/** Body of `POST /v1/reviews/{id}/guest-review` (and `PUT /v1/channels/airbnb/reviews/{id}`). */
export type GuestReviewSubmit = components['schemas']['AirbnbHostReviewSubmit'];

/**
 * A Repull listing paired with its Airbnb connection rows. Returned by
 * `GET /v1/channels/airbnb/listings/{id}` and as the element type of
 * {@link AirbnbListingListResponse}.
 */
export type AirbnbListing = components['schemas']['AirbnbListing'];
/** One `listings_airbnb` row under {@link AirbnbListing.connections}. */
export type AirbnbConnection = components['schemas']['AirbnbConnection'];
/**
 * Freshness indicator carried by every DB-backed Airbnb read. Tells you WHY a
 * column may be null or stale without per-row error envelopes — the endpoint
 * always returns 200 + whatever the local mirror holds. Read `stale` first;
 * when it is `true`, `reason` says why and `fixUrl` is the dashboard screen
 * that resolves it (typically Airbnb reconnect).
 */
export type AirbnbDataFreshness = components['schemas']['AirbnbDataFreshness'];
/**
 * Returned by `GET /v1/channels/airbnb/listings`. The canonical
 * `{ data, pagination }` envelope plus a required `dataFreshness` — this
 * endpoint reads the local Airbnb mirror, never Airbnb upstream, so the
 * freshness signal is part of the response contract rather than an extra.
 */
export type AirbnbListingListResponse = components['schemas']['AirbnbListingListResponse'];

// --- Airbnb listing content (v0.2.15) -------------------------------------
//
// The Airbnb content surface is largely declared inline in the spec rather
// than as named `components.schemas`, so these aliases are derived from the
// generated `operations` map. That keeps them exactly what the API declares
// — nothing here is hand-written.
//
// Every write answers with a `stored` flag (was our own copy brought in line)
// or, for the two `AirbnbContentWriteResponse` routes, with `blockedFields`.
// A 200 is NOT proof the change landed: Airbnb locks host-managed fields on
// established listings and answers 200 while applying nothing for them.

/** `GET /v1/channels/airbnb/listings/{id}/booking-settings`. */
export type AirbnbBookingSettingsResult =
  operations['get_airbnb_booking_settings']['responses'][200]['content']['application/json'];
/** Request body for `PUT .../booking-settings`. Partial — unknown fields are refused with 422. */
export type AirbnbBookingSettingsUpdateRequest =
  NonNullable<operations['update_airbnb_booking_settings']['requestBody']>['content']['application/json'];
/** Returned by `PUT .../booking-settings`. `applied` names the upstream groups written. */
export type AirbnbBookingSettingsUpdateResult =
  operations['update_airbnb_booking_settings']['responses'][200]['content']['application/json'];

/** `GET /v1/channels/airbnb/listings/{id}/details`. */
export type AirbnbListingDetailsResult =
  operations['getAirbnbListingDetails']['responses'][200]['content']['application/json'];
/** The details payload itself — carries `lockedFields`, the attributes Airbnb will not let you change. */
export type AirbnbListingDetails = components['schemas']['AirbnbListingDetailsResponse'];
/** Request body for `PUT .../details`. */
export type AirbnbListingDetailsWriteRequest =
  components['schemas']['AirbnbListingDetailsWriteRequest'];
/**
 * Result of a content write (`PUT .../details`, `PUT .../descriptions`).
 * Read `blockedFields`: `[]` is what a landed write looks like.
 */
export type AirbnbContentWriteResponse = components['schemas']['AirbnbContentWriteResponse'];

/** `GET /v1/channels/airbnb/listings/{id}/permits`. */
export type AirbnbPermitsResult =
  operations['listAirbnbListingPermits']['responses'][200]['content']['application/json'];
/** Request body for `PUT .../permits`. */
export type AirbnbPermitsWriteRequest = components['schemas']['AirbnbPermitsWriteRequest'];
/** Returned by `PUT .../permits`. */
export type AirbnbPermitsWriteResult =
  operations['updateAirbnbListingPermits']['responses'][200]['content']['application/json'];

/** `GET /v1/channels/airbnb/listings/{id}/safety-disclosures`. */
export type AirbnbSafetyDisclosuresResult =
  operations['listAirbnbListingSafetyDisclosures']['responses'][200]['content']['application/json'];
/** One guest-safety disclosure. */
export type AirbnbSafetyDisclosure = components['schemas']['AirbnbSafetyDisclosure'];
/** Request body for `PUT .../safety-disclosures`. A MERGE — omit a type to leave it alone. */
export type AirbnbSafetyDisclosuresWriteRequest =
  components['schemas']['AirbnbSafetyDisclosuresWriteRequest'];
/** Returned by `PUT .../safety-disclosures`. */
export type AirbnbSafetyDisclosuresWriteResult =
  operations['updateAirbnbListingSafetyDisclosures']['responses'][200]['content']['application/json'];

/** `GET /v1/channels/airbnb/listings/{id}/descriptions`. */
export type AirbnbDescriptionsResult =
  operations['list_airbnb_listing_descriptions']['responses'][200]['content']['application/json'];
/** Request body for `PUT .../descriptions` — one locale's copy. */
export type AirbnbDescriptionWriteRequest = components['schemas']['AirbnbDescriptionWriteRequest'];

/** Request body for `PATCH /v1/channels/airbnb/listings/{id}/photos`. */
export type AirbnbPhotoUpdateRequest =
  NonNullable<operations['update_airbnb_listing_photo']['requestBody']>['content']['application/json'];
/** Returned by `PATCH .../photos`. */
export type AirbnbPhotoUpdateResult =
  operations['update_airbnb_listing_photo']['responses'][200]['content']['application/json'];
/** Request body for `PUT .../photos/order` — every id in display order. */
export type AirbnbPhotoOrderRequest =
  NonNullable<operations['reorder_airbnb_listing_photos']['requestBody']>['content']['application/json'];
/** Returned by `PUT .../photos/order`. */
export type AirbnbPhotoOrderResult =
  operations['reorder_airbnb_listing_photos']['responses'][200]['content']['application/json'];
/** Request body for `PUT .../photos/cover`. */
export type AirbnbPhotoCoverRequest =
  NonNullable<operations['set_airbnb_listing_cover_photo']['requestBody']>['content']['application/json'];
/** Returned by `PUT .../photos/cover`. */
export type AirbnbPhotoCoverResult =
  operations['set_airbnb_listing_cover_photo']['responses'][200]['content']['application/json'];
/** One photo's position in the tour. `sortOrder` is a relative sort key, not an address. */
export type AirbnbPhotoPosition = components['schemas']['AirbnbPhotoPosition'];

/** `GET /v1/channels/airbnb/listings/{id}/rooms`. */
export type AirbnbRoomsResult =
  operations['list_airbnb_listing_rooms']['responses'][200]['content']['application/json'];
/** Request body for `PUT .../rooms` — `beds` REPLACES the room's arrangement. */
export type AirbnbRoomUpdateRequest =
  NonNullable<operations['update_airbnb_listing_room']['requestBody']>['content']['application/json'];
/** Returned by `PUT .../rooms`. */
export type AirbnbRoomUpdateResult =
  operations['update_airbnb_listing_room']['responses'][200]['content']['application/json'];

/** `GET /v1/channels/airbnb/listings/{id}/amenities`. */
export type AirbnbAmenitiesResult =
  operations['list_airbnb_listing_amenities']['responses'][200]['content']['application/json'];
/** Request body for `PUT .../amenities`. */
export type AirbnbAmenitiesUpdateRequest =
  NonNullable<operations['update_airbnb_listing_amenities']['requestBody']>['content']['application/json'];
/** Returned by `PUT .../amenities` — counts of what was written. */
export type AirbnbAmenitiesUpdateResult =
  operations['update_airbnb_listing_amenities']['responses'][200]['content']['application/json'];

/** Optional body for `POST /v1/listings/{id}/pull/airbnb`. */
export type ListingPullAirbnbRequest = components['schemas']['ListingPullAirbnbRequest'];
/**
 * Returned by `POST /v1/listings/{id}/pull/airbnb`. Read `refreshedFromChannel`:
 * `false` means Airbnb could not be read and the projection ran off the copy we
 * already held.
 */
export type ListingPullResponse = components['schemas']['ListingPullResponse'];

/** Request body for `POST /v1/guests`. */
export type GuestCreateRequest = components['schemas']['GuestCreateRequest'];
/** Returned by `POST /v1/guests`. Read `created` — a 2xx does not mean a new record. */
export type GuestCreateResponse = components['schemas']['GuestCreateResponse'];
/** Request body for `PATCH /v1/guests/{id}`. At least one field is required. */
export type GuestUpdateRequest = components['schemas']['GuestUpdateRequest'];
/** Returned by `PATCH /v1/guests/{id}`. `pms` lists each connected PMS the change was written to first. */
export type GuestUpdateResponse = components['schemas']['GuestUpdateResponse'];
/** Request body for `POST /v1/reservations`. */
export type ReservationCreateRequest = components['schemas']['ReservationCreateRequest'];
/** Returned by `POST /v1/reservations` (201). */
export type ReservationCreateResponse = components['schemas']['ReservationCreateResponse'];
/** Request body for `PATCH /v1/reservations/{id}`. At least one field is required. */
export type ReservationUpdateRequest = components['schemas']['ReservationUpdateRequest'];
/** Returned by `PATCH /v1/reservations/{id}`. `changed` lists the fields actually written. */
export type ReservationUpdateResponse = components['schemas']['ReservationUpdateResponse'];
/** Request body for `POST /v1/reservations/quote` — price and check a stay in the PMS without booking. */
export type ReservationQuoteRequest = components['schemas']['ReservationQuoteRequest'];
/** Returned by `POST /v1/reservations/quote`. `available: false` is an answer — read `restrictions`. */
export type ReservationQuoteResponse = components['schemas']['ReservationQuoteResponse'];
/** `GET /v1/reservations/summary` query: period, counting basis, grouping and `as_of` for pace. */
export type ReservationSummaryQuery = NonNullable<operations['get_reservation_summary']['parameters']['query']>;
/** `GET /v1/reservations/summary` response: totals per currency and, with `group_by`, one row per group. */
export type ReservationSummary = operations['get_reservation_summary']['responses'][200]['content']['application/json'];
/** One row of a reservation summary (bookings, nights, revenue, payout, occupancy…). */
export type ReservationSummaryGroup = ReservationSummary['totals'][number];
/** The `pms` block on reservation write responses — what the PMS did with the write. */
export type ReservationPmsOutcome = components['schemas']['ReservationPmsOutcome'];
/** `capabilities.reservations` on listing and connection responses. */
export type ReservationCapabilities = components['schemas']['ReservationCapabilities'];
/**
 * `capabilities.pms` on `GET /v1/listings/{id}` and `GET /v1/connect/{provider}` —
 * what the API does through a connected PMS beyond reservation writes. A `false`
 * flag is a `422 pms_write_unsupported` naming the PMS.
 */
export type PmsCapabilities = components['schemas']['PmsCapabilities'];
/** A connection's next step (`action`), alongside `fixUrl`. */
export type ConnectionAction = components['schemas']['ConnectionAction'];
/** Guest identity accepted inline by `POST /v1/reservations`. */
export type ReservationGuestInput = components['schemas']['ReservationGuestInput'];
/** Request body for `POST /v1/conversations/{id}/messages`. */
export type SendMessageRequest = components['schemas']['SendMessageRequest'];
/** Returned by `POST /v1/conversations/{id}/messages`. */
export type SendMessageResponse = components['schemas']['SendMessageResponse'];
/** One file in `SendMessageRequest.attachments` (up to 5 per message; per-channel limits apply). */
export type SendMessageAttachment = components['schemas']['SendMessageAttachment'];
/** One delivered file echoed back on `SendMessageResponse`. */
export type SentAttachment = components['schemas']['SentAttachment'];

/** Body of `POST /v1/conversations/{id}/pre-approval` (optional). */
export type ConversationPreApprovalRequest =
  NonNullable<operations['preapprove_conversation']['requestBody']>['content']['application/json'];
/** Returned by `POST /v1/conversations/{id}/pre-approval` (201). */
export type ConversationPreApproval =
  operations['preapprove_conversation']['responses'][201]['content']['application/json'];
/** Body of `POST /v1/conversations/{id}/special-offers`. */
export type SpecialOfferCreateRequest =
  operations['create_conversation_special_offer']['requestBody']['content']['application/json'];
/** A special offer — returned by create (201) and `GET /v1/conversations/{id}/special-offers/{offerId}`. */
export type SpecialOffer =
  operations['get_conversation_special_offer']['responses'][200]['content']['application/json'];
/** Returned by `DELETE /v1/conversations/{id}/special-offers/{offerId}`. */
export type SpecialOfferWithdrawResponse =
  operations['withdraw_conversation_special_offer']['responses'][200]['content']['application/json'];
/** Returned by `GET /v1/channels/airbnb/offers?offerId=` — a pre-approval or special offer read live from Airbnb. */
export type AirbnbOffer =
  operations['get_airbnb_offer']['responses'][200]['content']['application/json'];
/** Body of `POST /v1/reservations/{id}/decline`. */
export type ReservationDeclineRequest =
  operations['decline_reservation_request']['requestBody']['content']['application/json'];
/** Returned by `POST /v1/reservations/{id}/accept` and `/decline`. */
export type ReservationRequestResponse =
  operations['accept_reservation_request']['responses'][200]['content']['application/json'];
/** Body of `POST /v1/reservations/{id}/cancel`. */
export type ReservationCancelRequest = NonNullable<
  operations['cancel_reservation']['requestBody']
>['content']['application/json'];
/** Returned by `POST /v1/reservations/{id}/cancel`. */
export type ReservationCancelResponse =
  operations['cancel_reservation']['responses'][200]['content']['application/json'];
/** Body of `POST /v1/reservations/{id}/no-show`. New in v0.2.85. */
export type ReservationNoShowRequest = NonNullable<
  operations['report_no_show']['requestBody']
>['content']['application/json'];
/** Body of `POST /v1/reservations/{id}/invalid-card`. New in v0.2.85. */
export type ReservationInvalidCardRequest = NonNullable<
  operations['report_invalid_card']['requestBody']
>['content']['application/json'];
/** Body of `POST /v1/reservations/{id}/guest-misconduct`. New in v0.2.85. */
export type ReservationGuestMisconductRequest =
  operations['report_guest_misconduct']['requestBody']['content']['application/json'];
/** Returned by `POST /v1/reservations/{id}/no-show`, `/invalid-card` and `/guest-misconduct`. New in v0.2.85. */
export type ReservationReportResponse =
  operations['report_no_show']['responses'][200]['content']['application/json'];
/** Returned by `GET /v1/reservations/guest-misconduct-categories`. New in v0.2.85. */
export type GuestMisconductCategoriesResponse =
  operations['list_guest_misconduct_categories']['responses'][200]['content']['application/json'];
/** Returned by `GET /v1/listings/{id}/units` — the rooms under a Mews or Cloudbeds room type. */
export type ListingUnitsResponse =
  operations['listListingUnits']['responses'][200]['content']['application/json'];
/** Body of `POST /v1/connect/mews/credentials`. */
export type MewsCredentialsRequest =
  operations['submitMewsCredentials']['requestBody']['content']['application/json'];
/** Body of `POST /v1/connect/cloudbeds/credentials`. */
export type CloudbedsCredentialsRequest =
  operations['submitCloudbedsCredentials']['requestBody']['content']['application/json'];
/** Returned by `POST /v1/connect/{mews,cloudbeds}/credentials`. */
export type HotelPmsCredentialsResponse =
  operations['submitMewsCredentials']['responses'][200]['content']['application/json'];
/** Body of `POST /v1/connect/track/credentials` — Track domain plus an API key + secret. */
export type TrackCredentialsRequest =
  operations['submitTrackCredentials']['requestBody']['content']['application/json'];
/** Returned by `POST /v1/connect/track/credentials`. */
export type TrackCredentialsResponse =
  operations['submitTrackCredentials']['responses'][200]['content']['application/json'];
/** Returned by `GET /v1/inquiries`. */
export type InquiryListResponse =
  operations['list_inquiries']['responses'][200]['content']['application/json'];
/** One inquiry row from `GET /v1/inquiries`. */
export type Inquiry = InquiryListResponse['data'][number];

/** Every webhook event type the API can deliver. */
export type WebhookEventType = components['schemas']['WebhookEventType'];
/** Discriminated union of every webhook delivery envelope, keyed on `type`. */
export type WebhookEvent = components['schemas']['WebhookEvent'];
/** `data.object` of `inquiry.*` webhook events. */
export type InquiryWebhookObject = components['schemas']['InquiryWebhookObject'];
/** `inquiry.created` webhook delivery. */
export type InquiryCreatedEvent = components['schemas']['InquiryCreatedEvent'];
/** `inquiry.updated` webhook delivery. */
export type InquiryUpdatedEvent = components['schemas']['InquiryUpdatedEvent'];
/** `reservation.request.created` webhook delivery (a guest asked to book; accept or decline it). */
export type ReservationRequestCreatedEvent = components['schemas']['ReservationRequestCreatedEvent'];
/** `reservation.request.updated` webhook delivery (the request was accepted, declined or expired). */
export type ReservationRequestUpdatedEvent = components['schemas']['ReservationRequestUpdatedEvent'];

/**
 * Custom field-mapping schema. Reshapes the `native` response payload into
 * your app's preferred field names. Apply one per request via the
 * `X-Schema: <name>` header on any read endpoint.
 */
export type CustomSchema = components['schemas']['CustomSchema'];
/** Row shape returned by `GET /v1/schema/custom`. */
export type CustomSchemaSummary = components['schemas']['CustomSchemaSummary'];
/** Request body for `POST /v1/schema/custom`. */
export type CustomSchemaCreate = components['schemas']['CustomSchemaCreate'];
/** Returned by `POST /v1/schema/custom` (201). */
export type CustomSchemaCreateResponse = components['schemas']['CustomSchemaCreateResponse'];
/** Request body for `PATCH /v1/schema/custom/{id}`. `name` is intentionally not patchable. */
export type CustomSchemaUpdate = components['schemas']['CustomSchemaUpdate'];
/** Returned by `GET /v1/schema/custom`. */
export type CustomSchemaListResponse = components['schemas']['CustomSchemaListResponse'];
/** Returned by `DELETE /v1/schema/custom/{id}`. */
export type CustomSchemaDeleteResponse = components['schemas']['CustomSchemaDeleteResponse'];
/** Mappings object — keys are output field names, values are expressions over the native payload. */
export type CustomSchemaMappings = components['schemas']['CustomSchemaMappings'];

/**
 * Canonical cursor-based pagination envelope returned by EVERY list endpoint.
 *
 * Pass `nextCursor` back as `?cursor=<value>` to fetch the next page; stop
 * when `hasMore` is `false`. The cursor is opaque base64 — do not parse or
 * construct it by hand. `total` is included by default (omit
 * `?include_total=true` semantics live on each endpoint) and may be absent
 * on very large workspaces when `?include_total=false` is passed.
 */
export type Pagination = components['schemas']['Pagination'];
/** @deprecated Alias for {@link Pagination}. Removed in a future major. */
export type CursorPagination = components['schemas']['Pagination'];
/** @deprecated Alias for {@link Pagination}. Removed in a future major. */
export type ReservationPagination = components['schemas']['Pagination'];

/**
 * Connect session, returned by `POST /v1/connect/airbnb` (and other
 * single-provider Connect routes).
 *
 * v0.2.0 rename: `oauthUrl` → `url`. Send the user to `url` (hosted on
 * `connect.repull.dev`) and they bounce back to the `redirectUrl` you
 * supplied after consent.
 */
export interface ConnectSession {
  sessionId: string;
  /** Hosted URL to redirect the user to. Renamed from `oauthUrl` in v0.2.0. */
  url: string;
  provider: string;
  expiresAt: string;
}

/**
 * Multi-channel picker session, returned by `POST /v1/connect` (no provider).
 *
 * `url` points at the hosted picker on connect.repull.dev — the user picks
 * a channel, completes the per-pattern handoff, then bounces back to the
 * `redirectUrl` you supplied.
 */
export interface ConnectPickerSession {
  sessionId: string;
  url: string;
  expiresAt: string;
  /** Echo of the opaque `state` you passed in, or null. */
  state: string | null;
}

export type ConnectPattern = 'oauth' | 'credentials' | 'claim' | 'activation';
export type ConnectChannelCategory = 'ota' | 'pms';
export type ConnectChannelStatus = 'live' | 'beta' | 'coming_soon';

/** A single channel as returned by `GET /v1/connect/providers`. */
export interface ConnectProvider {
  id: string;
  displayName: string;
  category: ConnectChannelCategory;
  connectPattern: ConnectPattern;
  status: ConnectChannelStatus;
  logoUrl: string | null;
  description: string | null;
  docsUrl: string | null;
  aliases?: string[];
}

/**
 * Public-facing host metadata returned alongside a connection status.
 *
 * Currently populated for Airbnb only — the host's first name + Airbnb avatar
 * pulled from the partner-API host record. Email is intentionally NOT
 * included: Airbnb does not expose host email through their partner API,
 * and the customer's own login email is what they already know.
 *
 * For non-Airbnb providers `host` is `null` until per-provider enrichment
 * lands.
 */
export interface ConnectHost {
  /** Short display name (e.g. Airbnb first name). */
  displayName: string | null;
  /** Preferred long-form name; falls back to displayName when no preferred form is set. */
  displayNameLong: string | null;
  /** Profile picture URL (small). */
  avatarUrl: string | null;
  /** Profile picture URL (large). */
  avatarUrlLarge: string | null;
  /** Per-provider activation/onboarding status. */
  activationStatus: string | null;
}

export interface ConnectStatus {
  connected: boolean;
  provider: string;
  /**
   * Repull-side connection ID. Stable across token refreshes. Present when
   * `connected` is true. v0.2.0: now a string (was number in v0.1.x).
   */
  id?: string;
  externalAccountId?: string | null;
  status?: 'active' | 'inactive' | 'error';
  createdAt?: string;
  /**
   * Host metadata for the linked account. Populated for Airbnb when the
   * host row exists; null for other providers. Use this to render an
   * account-level confirmation card (avatar + name) instead of just an ID.
   */
  host?: ConnectHost | null;
  /**
   * Airbnb only: every Airbnb account this workspace has connected, including
   * ones since disconnected. Pass `externalAccountId` as `accountId` to
   * `disconnect()` to disconnect one account.
   */
  accounts?: ConnectAccount[];
  /** PMS connections only: what your app may change in the PMS. */
  writePolicy?: PmsWritePolicy;
  [key: string]: unknown;
}

/**
 * What your app may change in a connected PMS. Hotel PMSs (Cloudbeds, Mews)
 * start with every `calendar` switch off; other PMSs start with everything on.
 */
export interface PmsWritePolicy {
  calendar: {
    /** Open and close nights. */
    availability: boolean;
    /** Nightly prices. */
    rates: boolean;
    /** Minimum stay and other stay restrictions. */
    restrictions: boolean;
  };
  reservations: {
    /** Create bookings from booking websites. */
    website: boolean;
    /** Change and cancel bookings from the dashboard. */
    dashboard: boolean;
    /** Create, change and cancel bookings through the reservations API. */
    api: boolean;
  };
}

/** Only the switches you send change. */
export interface PmsWritePolicyPatch {
  calendar?: Partial<PmsWritePolicy['calendar']>;
  reservations?: Partial<PmsWritePolicy['reservations']>;
}

/** Response of `GET/PATCH /v1/connect/{provider}/write-policy`. */
export interface PmsWritePolicyResponse {
  provider: string;
  writePolicy: PmsWritePolicy;
  /** What this provider starts with. */
  defaults: PmsWritePolicy;
}

/** One entry of {@link ConnectStatus.accounts}. */
export interface ConnectAccount {
  /** Airbnb host id, as a string (it can exceed 2^53). */
  externalAccountId?: string;
  name?: string | null;
  pictureUrl?: string | null;
  status?: string | null;
  /** True while the account is active and its authorization is usable. */
  connected?: boolean;
}

export type AirbnbAccessType = 'read_only' | 'full_access' | 'messaging';

export type RepullProvider =
  | 'airbnb'
  | 'booking'
  | 'plumguide'
  | 'vrbo'
  | 'hostaway'
  | 'guesty'
  | 'lodgify'
  | 'hostfully'
  | 'track'
  | (string & {});

/**
 * Canonical paginated list response. Every list endpoint on
 * `api.repull.dev` returns this exact shape in v0.2.0 — no more bespoke
 * envelopes, no more legacy `offset/limit` pagination.
 *
 * Walk pages with `?cursor=<pagination.nextCursor>`; stop when
 * `pagination.hasMore` is `false`.
 */
export interface ListResponse<T> {
  data: T[];
  pagination: Pagination;
}

/**
 * @deprecated Alias for {@link ListResponse}. v0.1.x called this
 * `CursorListResponse`. Will be removed in a future major.
 */
export type CursorListResponse<T> = ListResponse<T>;

/**
 * @deprecated Alias for `ListResponse<Reservation>`. v0.1.x called this
 * `ReservationListResponse`. Will be removed in a future major.
 */
export type ReservationListResponse<T = Reservation> = ListResponse<T>;

/** Health endpoint response. */
export interface HealthResponse {
  status: 'ok' | 'degraded' | string;
  service: string;
  version: string;
  timestamp: string;
}

// ============================================================================
// Atlas market intelligence (`GET /v1/markets`)
// ============================================================================

/** One market the customer operates in (per-city KPIs). */
export type MarketSummary = components['schemas']['MarketSummary'];

/** Customer listing pin for the markets map view (lat/lng + ADR). */
export type MarketMyListing = components['schemas']['MarketMyListing'];
/** @deprecated Alias for {@link MarketMyListing}. Removed in a future major. */
export type MarketListingPin = MarketMyListing;

/** A market the customer doesn't yet operate in but Atlas has comp coverage for. */
export type MarketBrowseEntry = components['schemas']['MarketBrowseEntry'];
/** @deprecated Alias for {@link MarketBrowseEntry}. Removed in a future major. */
export type BrowseMarket = MarketBrowseEntry;

/** Featured discovery market entry on the markets overview. */
export type MarketBrowseFeatured = components['schemas']['MarketBrowseFeatured'];
/** Country bucket for the markets overview discovery summary. */
export type MarketBrowseCategory = components['schemas']['MarketBrowseCategory'];

/**
 * `GET /v1/markets` overview response. v0.2.0 reshape: per-city KPIs now
 * live in `data` (matches the canonical envelope), with auxiliary slices
 * (`totals`, `myListings`, `browse`, `freeMarket`, `subscriptions`,
 * `tier`) returned as siblings.
 */
export type MarketsResponse = components['schemas']['MarketsOverviewResponse'];

/** `GET /v1/markets/browse` paginated discovery catalog. */
export type MarketBrowseResponse = components['schemas']['MarketBrowseResponse'];

// ============================================================================
// Atlas pricing recommendations (`GET /v1/listings/{id}/pricing`)
// ============================================================================

export type PricingRecommendationStatus = 'pending' | 'applied' | 'declined' | 'expired' | string;

/**
 * One day's pricing recommendation. `factors` is a free-form structure the
 * model emits (e.g. `{ event: 'F1 Grand Prix', demand: 'high' }`) — render
 * its keys as chips.
 */
export interface PricingRecommendation {
  date: string;
  currentPrice: number | null;
  recommendedPrice: number;
  minPrice: number | null;
  maxPrice: number | null;
  currency: string | null;
  confidence: number;
  bookingProbability: number | null;
  expectedRevenue: number | null;
  factors: Record<string, unknown> | null;
  status: PricingRecommendationStatus;
  modelVersion: string | null;
  generatedAt: string | null;
}

export interface PricingResponse {
  recommendations: PricingRecommendation[];
  listing?: {
    aiBasePrice?: number | null;
    aiBasePriceFactors?: Record<string, unknown> | null;
    aiQualityTier?: string | null;
    aiSegment?: string | null;
    currency?: string | null;
  } | null;
  compSummary?: {
    compCount: number;
    compAvg: number | null;
    compMin: number | null;
    compMax: number | null;
  } | null;
  [key: string]: unknown;
}

// ─── Repull Migrate ──────────────────────────────────────────────
/** One migration — a property manager moved into a workspace of their own. */
export type Migration = components['schemas']['Migration'];
export type MigrationState = components['schemas']['Migration']['state'];
export type MigrationImportRun = components['schemas']['MigrationImportRun'];
export type MigrationReport = components['schemas']['MigrationReport'];
export type MigrationChannelMap = components['schemas']['MigrationChannelMap'];
export type MigrationCutoverCheck = components['schemas']['MigrationCutoverCheck'];

// ─── Hotels, workspaces, billing ───────────────────────────────────────
/** `GET /v1/hotels` — hotels and their room types, with room counts. */
export type HotelListResponse = operations['listHotels']['responses'][200]['content']['application/json'];
export type Hotel = NonNullable<HotelListResponse['data']>[number];
/** `GET /v1/hotels/{id}` — one hotel and its room types. */
export type HotelDetail = operations['getHotel']['responses'][200]['content']['application/json'];
// ─── Hotel inventory: several units in one booking, unit blocks, group holds ───
/** One line of `units` on `POST /v1/reservations` — a listing (room type), how many units of it, and its guests. */
export type ReservationUnitLine = components['schemas']['ReservationUnitLine'];
/** `capabilities.inventory` — whether unit blocks and group holds can be written for a listing or connection. */
export type InventoryCapabilities = components['schemas']['InventoryCapabilities'];
/** A unit block (rooms taken out of sale) — `/v1/unit-blocks`. */
export type UnitBlock = components['schemas']['UnitBlock'];
export type UnitBlockCreateRequest = components['schemas']['UnitBlockCreateRequest'];
export type UnitBlockListResponse = operations['listUnitBlocks']['responses'][200]['content']['application/json'];
export type UnitBlockListQuery = NonNullable<operations['listUnitBlocks']['parameters']['query']>;
/** A group hold (an allotment of rooms held for a group) — `/v1/group-holds`. */
export type GroupHold = components['schemas']['GroupHold'];
export type GroupHoldCreateRequest = components['schemas']['GroupHoldCreateRequest'];
export type GroupHoldListResponse = operations['listGroupHolds']['responses'][200]['content']['application/json'];
export type GroupHoldListQuery = NonNullable<operations['listGroupHolds']['parameters']['query']>;
/** `DELETE /v1/unit-blocks/{id}` and `DELETE /v1/group-holds/{id}`. */
export type InventoryDeleted = components['schemas']['InventoryDeleted'];
/** A customer workspace opened by `POST /v1/connect` with `workspace`, or by Repull Migrate. */
export type Workspace = components['schemas']['Workspace'];
export type WorkspaceListResponse = operations['listWorkspaces']['responses'][200]['content']['application/json'];
/** `GET /v1/billing` — plan, request limits, usage this period and `manageUrl`. */
export type Billing = operations['get_billing']['responses'][200]['content']['application/json'];
export type MigrationReservationRef = components['schemas']['MigrationReservationRef'];
export type MigrationImportPayload = components['schemas']['MigrationImportPayload'];
export type MigrationCompletedEvent = components['schemas']['MigrationCompletedEvent'];
export type MigrationFailedEvent = components['schemas']['MigrationFailedEvent'];

// ─── Vrbo listing content ──────────────────────────────────────────────
// The Vrbo content routes (`/v1/channels/vrbo/listings/{id}/...`) declare their
// shapes inline, so these are derived from the generated `operations` map —
// exactly what the API declares, nothing hand-written. New in v0.2.56.

/** JSON body of an operation's success response (200 by default). */
export type OperationResponse<
  K extends keyof operations,
  S extends keyof operations[K]['responses'] = 200 extends keyof operations[K]['responses'] ? 200 : keyof operations[K]['responses'],
> = operations[K]['responses'][S] extends { content: { 'application/json': infer T } } ? T : never;
/** JSON request body of an operation. */
export type OperationRequestBody<K extends keyof operations> =
  NonNullable<operations[K]['requestBody']> extends { content: { 'application/json': infer T } } ? T : never;
/** Query parameters of an operation. */
export type OperationQuery<K extends keyof operations> = NonNullable<operations[K]['parameters']['query']>;

/** `GET /v1/channels/vrbo/listings` — the Vrbo listing index. */
export type VrboListingListResponse = components['schemas']['VrboListingListResponse'];
/** `GET /v1/channels/vrbo/listings/{id}/content?sections=` — several sections in one read. */
export type VrboListingContentResult = OperationResponse<'getVrboListingContent'>;
/** `POST /v1/listings/{id}/publish/vrbo` request body — create, or push content onto a linked listing. */
export type VrboPublishRequest = OperationRequestBody<'publishListingToVrbo'>;
/** `POST /v1/listings/{id}/publish/vrbo` — `202` with `job.jobId`. */
export type VrboPublishJobStarted = OperationResponse<'publishListingToVrbo', 202>;
/** `GET /v1/listings/{id}/publish/vrbo?jobId=` — job progress; poll until `linked` is true. */
export type VrboPublishJob = OperationResponse<'getVrboPublishJob'>;

// ─── tiket.com ─────────────────────────────────────────────────────────
// `/v1/channels/tiket/*`, `/v1/listings/{id}/publish/tiket`. New in v0.2.65.

/** A tiket.com property with its room types, rate plans and mapped listings. */
export type TiketProperty = components['schemas']['TiketProperty'];
/** A tiket.com room type and the listing it is mapped to. */
export type TiketRoom = components['schemas']['TiketRoom'];
export type TiketRatePlan = components['schemas']['TiketRatePlan'];
export type TiketPropertyListResponse = components['schemas']['TiketPropertyListResponse'];
export type TiketPropertyRoomsResponse = components['schemas']['TiketPropertyRoomsResponse'];
/** One night of one room type and rate plan, as tiket.com holds it. */
export type TiketAriDay = components['schemas']['TiketAriDay'];
export type TiketAvailabilityResponse = components['schemas']['TiketAvailabilityResponse'];
export type TiketListingPricingResponse = components['schemas']['TiketListingPricingResponse'];
/** One date range of a rates / availability / restrictions write. */
export type TiketAriUpdate = components['schemas']['TiketAriUpdate'];
export type TiketAvailabilityUpdateRequest = components['schemas']['TiketAvailabilityUpdateRequest'];
export type TiketListingPricingUpdateRequest = components['schemas']['TiketListingPricingUpdateRequest'];
/** Result of a write, read back from tiket.com (`applied`). */
export type TiketAriWriteResponse = components['schemas']['TiketAriWriteResponse'];
/** One booked room of a tiket.com reservation, as tiket.com sent it. */
export type TiketReservation = components['schemas']['TiketReservation'];
export type TiketReservationListResponse = components['schemas']['TiketReservationListResponse'];
export type TiketContentResponse = components['schemas']['TiketContentResponse'];
export type TiketMapListingsRequest = components['schemas']['TiketMapListingsRequest'];
export type TiketMapListingsResponse = components['schemas']['TiketMapListingsResponse'];
export type TiketSetupRequest = components['schemas']['TiketSetupRequest'];
export type TiketSetupResponse = components['schemas']['TiketSetupResponse'];
export type TiketSyncResponse = components['schemas']['TiketSyncResponse'];
export type ListingPublishTiketResponse = components['schemas']['ListingPublishTiketResponse'];

// Airbnb multi-unit properties (POST /v1/channels/airbnb/setup, /v1/channels/airbnb/properties/{id}). New in v0.2.86.
type JsonBody<T> = T extends { requestBody?: { content: { 'application/json': infer B } } } ? B : never;
export type AirbnbSetupRequest = JsonBody<operations['airbnb_setup']>;
export type AirbnbSetupResponse = Record<string, unknown>;
export type AirbnbProperty = operations['get_airbnb_property']['responses'][200]['content']['application/json'];
export type AirbnbPropertyUpdateRequest = JsonBody<operations['update_airbnb_property']>;
export type AirbnbPropertyUpdateResponse = operations['update_airbnb_property']['responses'][200]['content']['application/json'];
export type AirbnbPropertyPhotoList = operations['list_airbnb_property_photos']['responses'][200]['content']['application/json'];
export type AirbnbPropertyPhotoAddRequest = JsonBody<operations['add_airbnb_property_photos']>;
export type AirbnbPropertyPhotoUpdateRequest = JsonBody<operations['update_airbnb_property_photo']>;

// Airbnb content review (GET /v1/channels/airbnb/listings/{id}/content-reviews). New in v0.2.87.
export type AirbnbContentReviews = operations['get_airbnb_content_reviews']['responses'][200]['content']['application/json'];

// Airbnb listing contracts (/v1/channels/airbnb/listings/{id}/contracts). New in v0.2.88.
export type AirbnbListingContract = operations['get_airbnb_listing_contract']['responses'][200]['content']['application/json'];
export type AirbnbListingContractReasonsRequest = JsonBody<operations['set_airbnb_listing_contract_reasons']>;
export type AirbnbListingContractUploadRequest = JsonBody<operations['upload_airbnb_listing_contract']>;
export type AirbnbListingContractUploadAccepted = operations['upload_airbnb_listing_contract']['responses'][202]['content']['application/json'];
export type AirbnbListingContractDeleteResult = operations['delete_airbnb_listing_contract']['responses'][200]['content']['application/json'];

// Optimize for Airbnb (/v1/channels/airbnb/listings/{id}/optimize, /v1/channels/airbnb/optimize). New in v0.2.112.
export type AirbnbOptimizeListingResponse = components['schemas']['AirbnbOptimizeListingResponse'];
export type AirbnbOptimizeOpportunity = components['schemas']['AirbnbOptimizeOpportunity'];
export type AirbnbOptimizeDecisionRequest = components['schemas']['AirbnbOptimizeDecisionRequest'];
export type AirbnbOptimizeDecisionResponse = components['schemas']['AirbnbOptimizeDecisionResponse'];
export type AirbnbOptimizeWorkspaceResponse = components['schemas']['AirbnbOptimizeWorkspaceResponse'];
export type AirbnbOptimizeListQuery = NonNullable<operations['list_airbnb_optimize_opportunities']['parameters']['query']>;
export type AirbnbOptimizeBulkRequest = components['schemas']['AirbnbOptimizeBulkRequest'];
export type AirbnbOptimizeBulkResponse = components['schemas']['AirbnbOptimizeBulkResponse'];
/** A night held for one channel while open on others (`channelClosures` on an availability day). New in v0.2.112. */
export type ChannelClosure = components['schemas']['ChannelClosure'];

// Airbnb Seamless Entry (/v1/channels/airbnb/listings/{id}/seamless-entry). New in v0.2.113.
export type AirbnbSeamlessEntryResponse = components['schemas']['AirbnbSeamlessEntryResponse'];
export type AirbnbSeamlessEntryUpdateRequest = components['schemas']['AirbnbSeamlessEntryUpdateRequest'];

// Listing booking settings (/v1/listings/{id}/settings). Inline shapes in the
// spec, derived from the generated `operations` map. New in v0.2.114.
/** `GET /v1/listings/{id}/settings` — the listing's values and each channel's. */
export type ListingSettingsResponse = OperationResponse<'get_listing_settings'>;
/** `PATCH /v1/listings/{id}/settings` request body — top-level settings plus `channels.<channel>` overrides. */
export type ListingSettingsUpdateRequest = OperationRequestBody<'update_listing_settings'>;
/** `PATCH /v1/listings/{id}/settings` — what each channel was sent and the settings after the change. */
export type ListingSettingsUpdateResponse = OperationResponse<'update_listing_settings'>;

// Force types-only namespace
export type Paths = paths;
