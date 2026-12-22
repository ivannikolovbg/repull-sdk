import { describe, expect, it } from 'vitest';
import { Repull, RepullAuthError } from '../src/index.js';

interface Captured {
  method: string;
  url: URL;
  body: unknown;
}

function client(responseBody: unknown = {}, status = 200) {
  const calls: Captured[] = [];
  const repull = new Repull({
    apiKey: 'sk_test_x',
    maxRetries: 0,
    fetch: async (input, init) => {
      calls.push({
        method: String(init?.method),
        url: new URL(String(input)),
        body: init?.body ? JSON.parse(String(init.body)) : undefined,
      });
      return new Response(JSON.stringify(responseBody), {
        status,
        headers: { 'content-type': 'application/json' },
      });
    },
  });
  return { repull, calls };
}

describe('connect.airbnb.create', () => {
  it('omits accessType when the caller does not pass one, so the host keeps the tier choice', async () => {
    const { repull, calls } = client({ url: 'https://connect.repull.dev/x' });
    await repull.connect.airbnb.create({ redirectUrl: 'https://app.example.com/done' });
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/connect/airbnb');
    expect(calls[0].body).toEqual({ redirectUrl: 'https://app.example.com/done' });
    expect(calls[0].body).not.toHaveProperty('accessType');
  });

  it('sends accessType when the caller chooses one', async () => {
    const { repull, calls } = client({});
    await repull.connect.airbnb.create({ redirectUrl: 'https://a.test/', accessType: 'messaging' });
    expect(calls[0].body).toEqual({ redirectUrl: 'https://a.test/', accessType: 'messaging' });
  });
});

describe('disconnect', () => {
  const response = {
    disconnected: true,
    provider: 'airbnb',
    accountId: '143778955',
    listingsDeactivated: ['4118'],
  };

  it('passes accountId as a query param and returns the typed response', async () => {
    const { repull, calls } = client(response);
    const res = await repull.connect.airbnb.disconnect({ accountId: '143778955' });
    expect(calls[0].method).toBe('DELETE');
    expect(calls[0].url.pathname).toBe('/v1/connect/airbnb');
    expect(calls[0].url.searchParams.get('accountId')).toBe('143778955');
    expect(res.listingsDeactivated).toEqual(['4118']);
  });

  it('sends no query string when accountId is omitted', async () => {
    const { repull, calls } = client(response);
    await repull.connect.booking.disconnect();
    expect(calls[0].url.pathname).toBe('/v1/connect/booking');
    expect(calls[0].url.search).toBe('');
  });

  it('generic connect.disconnect(provider, { accountId }) works too', async () => {
    const { repull, calls } = client(response);
    await repull.connect.disconnect('booking', { accountId: 12345 });
    expect(calls[0].url.pathname).toBe('/v1/connect/booking');
    expect(calls[0].url.searchParams.get('accountId')).toBe('12345');
  });
});

describe('reservations.list by confirmation code', () => {
  it('forwards confirmation_code as a query param', async () => {
    const { repull, calls } = client({ data: [], pagination: {} });
    await repull.reservations.list({ confirmation_code: 'HMABCD1234' });
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.pathname).toBe('/v1/reservations');
    expect(calls[0].url.searchParams.get('confirmation_code')).toBe('HMABCD1234');
  });
});

describe('listings.setStatus', () => {
  it('POSTs string ids to /v1/listings/status', async () => {
    const { repull, calls } = client({ active: false, updated: ['4118'], unchanged: ['4119'] });
    const res = await repull.listings.setStatus({ listingIds: [4118, '4119'], active: false });
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/listings/status');
    expect(calls[0].body).toEqual({ listingIds: ['4118', '4119'], active: false });
    expect(res.updated).toEqual(['4118']);
    expect(res.unchanged).toEqual(['4119']);
  });
});

describe('list status filters', () => {
  it('listings.list forwards status=all', async () => {
    const { repull, calls } = client({ data: [], pagination: { nextCursor: null, hasMore: false } });
    await repull.listings.list({ status: 'all' });
    expect(calls[0].url.searchParams.get('status')).toBe('all');
  });

  it('properties.list forwards status=inactive', async () => {
    const { repull, calls } = client({ data: [], pagination: { nextCursor: null, hasMore: false } });
    await repull.properties.list({ status: 'inactive' });
    expect(calls[0].url.searchParams.get('status')).toBe('inactive');
  });
});

describe('listings.pullFromAirbnb', () => {
  it('POSTs an empty body to /v1/listings/{id}/pull/airbnb', async () => {
    const { repull, calls } = client({
      listingId: '4118',
      channel: 'airbnb',
      refreshedFromChannel: true,
      sections: ['details', 'photos'],
    });
    const res = await repull.listings.pullFromAirbnb(4118);
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/listings/4118/pull/airbnb');
    expect(calls[0].body).toEqual({});
    expect(res.sections).toEqual(['details', 'photos']);
  });

  it('forwards airbnbConnectionId when the listing has several connections', async () => {
    const { repull, calls } = client({ listingId: '4118', channel: 'airbnb' });
    await repull.listings.pullFromAirbnb('4118', { airbnbConnectionId: 'c-99' });
    expect(calls[0].body).toEqual({ airbnbConnectionId: 'c-99' });
  });
});

describe('listing list expansions', () => {
  it('listings.list forwards include=thumbnail', async () => {
    const { repull, calls } = client({ data: [], pagination: { nextCursor: null, hasMore: false } });
    await repull.listings.list({ include: 'thumbnail' });
    expect(calls[0].url.searchParams.get('include')).toBe('thumbnail');
  });

  it('channels.airbnb.listings.list forwards include and account_id', async () => {
    const { repull, calls } = client({
      data: [],
      pagination: { nextCursor: null, hasMore: false },
      dataFreshness: { lastSyncedAt: null, stale: false },
    });
    await repull.channels.airbnb.listings.list({
      include: 'amenities,thumbnail',
      account_id: '1772489413932732258',
    });
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings');
    expect(calls[0].url.searchParams.get('include')).toBe('amenities,thumbnail');
    expect(calls[0].url.searchParams.get('account_id')).toBe('1772489413932732258');
  });
});

describe('airbnb booking settings', () => {
  it('GETs the settings for a listing', async () => {
    const { repull, calls } = client({
      data: { bookingMode: 'instant_book' },
      dataFreshness: { lastSyncedAt: null, stale: false },
    });
    const res = await repull.channels.airbnb.listings.bookingSettings.get('4118');
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/booking-settings');
    expect(res.data.bookingMode).toBe('instant_book');
  });

  it('PUTs a partial update and returns which groups were applied', async () => {
    const { repull, calls } = client({ data: { applied: ['bookingSettings'], settings: {} } });
    const res = await repull.channels.airbnb.listings.bookingSettings.update(4118, {
      instantBook: { enabled: true },
      cancellation: { nonRefundable: { enabled: true, discountPercent: 10 } },
    });
    expect(calls[0].method).toBe('PUT');
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/booking-settings');
    expect(calls[0].body).toEqual({
      instantBook: { enabled: true },
      cancellation: { nonRefundable: { enabled: true, discountPercent: 10 } },
    });
    expect(res.data.applied).toEqual(['bookingSettings']);
  });
});

describe('airbnb content writes', () => {
  it('details.update PUTs to /details and surfaces blockedFields', async () => {
    const { repull, calls } = client({
      listingId: '4118',
      written: ['quiet_hours'],
      blockedFields: ['room_type_category'],
    });
    const res = await repull.channels.airbnb.listings.details.update('4118', {
      quiet_hours: [{ start_time: '22', end_time: '7' }],
      room_type_category: 'entire_home',
    });
    expect(calls[0].method).toBe('PUT');
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/details');
    expect(res.blockedFields).toEqual(['room_type_category']);
  });

  it('descriptions.update writes one locale', async () => {
    const { repull, calls } = client({ listingId: '4118', written: ['summary'], blockedFields: [] });
    await repull.channels.airbnb.listings.descriptions.update('4118', {
      locale: 'it',
      description: { summary: 'Un appartamento luminoso.' },
    });
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/descriptions');
    expect(calls[0].body).toEqual({
      locale: 'it',
      description: { summary: 'Un appartamento luminoso.' },
    });
  });

  it('descriptions.list forwards locale + country', async () => {
    const { repull, calls } = client({ data: [] });
    await repull.channels.airbnb.listings.descriptions.list('4118', { locale: 'it', country: 'IT' });
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.searchParams.get('locale')).toBe('it');
    expect(calls[0].url.searchParams.get('country')).toBe('IT');
  });

  it('permits.list forwards ?source=live', async () => {
    const { repull, calls } = client({ data: [] });
    await repull.channels.airbnb.listings.permits.list('4118', { source: 'live' });
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/permits');
    expect(calls[0].url.searchParams.get('source')).toBe('live');
  });

  it('permits.update PUTs the answers', async () => {
    const { repull, calls } = client({ data: {} });
    await repull.channels.airbnb.listings.permits.update('4118', {
      permits: [
        {
          regulatory_body: 'City of Radium Hot Springs',
          regulation_type: 'short_term_rental',
          answers: [{ question_key: 'permit_number', text_value: 'STR-123' }],
        },
      ],
    });
    expect(calls[0].method).toBe('PUT');
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/permits');
  });

  it('safetyDisclosures.update merges rather than replaces', async () => {
    const { repull, calls } = client({ data: {} });
    await repull.channels.airbnb.listings.safetyDisclosures.update('4118', {
      disclosures: [{ type: 'security_camera', value: false }],
    });
    expect(calls[0].method).toBe('PUT');
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/safety-disclosures');
    expect(calls[0].body).toEqual({ disclosures: [{ type: 'security_camera', value: false }] });
  });

  it('amenities.update PUTs is_present verdicts', async () => {
    const { repull, calls } = client({ data: { amenities: 1 }, stored: true });
    const res = await repull.channels.airbnb.listings.amenities.update(4118, {
      amenities: [{ id: 'wireless_internet', is_present: true }],
    });
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/amenities');
    expect(res.stored).toBe(true);
  });
});

describe('airbnb photos', () => {
  it('update PATCHes one photo', async () => {
    const { repull, calls } = client({ data: {}, stored: true });
    await repull.channels.airbnb.listings.photos.update('4118', {
      photo_id: 'p1',
      caption: 'Living room',
    });
    expect(calls[0].method).toBe('PATCH');
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/photos');
    expect(calls[0].body).toEqual({ photo_id: 'p1', caption: 'Living room' });
  });

  it('order PUTs the full id list to /photos/order', async () => {
    const { repull, calls } = client({ data: { order: [], applied: [], unchanged: 0 }, stored: true });
    await repull.channels.airbnb.listings.photos.order('4118', { photo_ids: ['p2', 'p1'] });
    expect(calls[0].method).toBe('PUT');
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/photos/order');
    expect(calls[0].body).toEqual({ photo_ids: ['p2', 'p1'] });
  });

  it('setCover PUTs to /photos/cover', async () => {
    const { repull, calls } = client({ data: { coverPhotoId: 'p2' }, stored: true });
    const res = await repull.channels.airbnb.listings.photos.setCover(4118, { photo_id: 'p2' });
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/photos/cover');
    expect(res.data?.coverPhotoId).toBe('p2');
  });
});

describe('airbnb rooms', () => {
  it('update sends roomId on the query string, not the body', async () => {
    const { repull, calls } = client({ data: {}, stored: true });
    await repull.channels.airbnb.listings.rooms.update('4118', 'r-7', {
      beds: [{ type: 'king_bed', quantity: 1 }],
    });
    expect(calls[0].method).toBe('PUT');
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/listings/4118/rooms');
    expect(calls[0].url.searchParams.get('roomId')).toBe('r-7');
    expect(calls[0].body).toEqual({ beds: [{ type: 'king_bed', quantity: 1 }] });
  });
});

describe('airbnb alterations', () => {
  it('cancel POSTs an empty body', async () => {
    const { repull, calls } = client({});
    await repull.channels.airbnb.alterations.cancel('alt-1');
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/alterations/alt-1/cancel');
    expect(calls[0].body).toEqual({});
  });
});

describe('listing_inactive errors', () => {
  it('surfaces code and listingIds on the thrown error', async () => {
    const { repull } = client(
      {
        error: {
          code: 'listing_inactive',
          message: 'Listing 4118 is inactive',
          listing_ids: ['4118'],
        },
      },
      403,
    );
    const err = await repull.listings.get('4118').catch((e: unknown) => e);
    expect(err).toBeInstanceOf(RepullAuthError);
    expect((err as RepullAuthError).code).toBe('listing_inactive');
    expect((err as RepullAuthError).listingIds).toEqual(['4118']);
  });
});

describe('v0.2.16 — inquiries, pre-approval, special offers, booking requests, attachments', () => {
  it('conversations.send forwards attachments in the body', async () => {
    const { repull, calls } = client({});
    await repull.conversations.send(164743, {
      message: 'Parking map attached',
      attachments: [{ url: 'https://cdn.example.com/map.jpg', contentType: 'image/jpeg' }],
    });
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/conversations/164743/messages');
    expect(calls[0].body).toEqual({
      message: 'Parking map attached',
      attachments: [{ url: 'https://cdn.example.com/map.jpg', contentType: 'image/jpeg' }],
    });
  });

  it('conversations.preApprove POSTs to /pre-approval with an empty body by default', async () => {
    const { repull, calls } = client({ conversationId: '164743', status: 'pre_approved' }, 201);
    const res = await repull.conversations.preApprove(164743);
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/conversations/164743/pre-approval');
    expect(calls[0].body).toEqual({});
    expect(res.status).toBe('pre_approved');
  });

  it('conversations.specialOffers create / get / withdraw hit the right paths', async () => {
    const { repull, calls } = client({ id: '1459920384', status: 'withdrawn' });
    await repull.conversations.specialOffers.create(164743, {
      checkIn: '2026-10-01',
      checkOut: '2026-10-05',
      guests: { adults: 2 },
      totalPrice: 880,
    });
    await repull.conversations.specialOffers.get(164743, '1459920384');
    await repull.conversations.specialOffers.withdraw(164743, '1459920384');
    expect(calls.map((c) => `${c.method} ${c.url.pathname}`)).toEqual([
      'POST /v1/conversations/164743/special-offers',
      'GET /v1/conversations/164743/special-offers/1459920384',
      'DELETE /v1/conversations/164743/special-offers/1459920384',
    ]);
    expect(calls[0].body).toEqual({
      checkIn: '2026-10-01',
      checkOut: '2026-10-05',
      guests: { adults: 2 },
      totalPrice: 880,
    });
  });

  it('reservations.accept / decline answer a booking request', async () => {
    const { repull, calls } = client({ reservationId: '236354', action: 'decline' });
    await repull.reservations.accept(236354);
    await repull.reservations.decline(236354, { reason: 'dates_not_available', message: 'Sorry, taken.' });
    expect(calls[0].url.pathname).toBe('/v1/reservations/236354/accept');
    expect(calls[1].url.pathname).toBe('/v1/reservations/236354/decline');
    expect(calls[1].body).toEqual({ reason: 'dates_not_available', message: 'Sorry, taken.' });
  });

  it('inquiries.list passes filters as query params', async () => {
    const { repull, calls } = client({ data: [], pagination: { nextCursor: null, hasMore: false } });
    await repull.inquiries.list({ status: 'all', listing_id: 23892, limit: 10 });
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.pathname).toBe('/v1/inquiries');
    expect(calls[0].url.searchParams.get('status')).toBe('all');
    expect(calls[0].url.searchParams.get('listing_id')).toBe('23892');
    expect(calls[0].url.searchParams.get('limit')).toBe('10');
  });
});

describe('channels.airbnb.offers.get', () => {
  it('reads an Airbnb offer by its Airbnb id via ?offerId=', async () => {
    const { repull, calls } = client({});
    await repull.channels.airbnb.offers.get('1459920384');
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.pathname).toBe('/v1/channels/airbnb/offers');
    expect(calls[0].url.searchParams.get('offerId')).toBe('1459920384');
  });
});

describe('reviews writes', () => {
  it('reply posts the message to the unified route', async () => {
    const { repull, calls } = client({ id: '187744', platform: 'booking', response: 'Thanks!' });
    await repull.reviews.reply(187744, { message: 'Thanks!' });
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/reviews/187744/reply');
    expect(calls[0].body).toEqual({ message: 'Thanks!' });
  });

  it('guestReview sends the host review body unchanged', async () => {
    const { repull, calls } = client({ id: '181567', externalReviewId: '1', submitted: true });
    const body = { publicReview: 'Great guest', rating: 5, isRevieweeRecommended: true };
    await repull.reviews.guestReview(181567, body);
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/reviews/181567/guest-review');
    expect(calls[0].body).toEqual(body);
  });
});

describe('reservations.quote / create on a PMS listing', () => {
  it('quote POSTs the stay to /v1/reservations/quote and returns the PMS answer', async () => {
    const answer = {
      listingId: '4118',
      provider: 'hostaway',
      checkIn: '2026-10-01',
      checkOut: '2026-10-05',
      available: true,
      total: 880,
      currency: 'USD',
      breakdown: { accommodation: 720, cleaningFee: 100, taxes: 60 },
      restrictions: [],
    };
    const { repull, calls } = client(answer);
    const res = await repull.reservations.quote({
      listingId: 4118,
      checkIn: '2026-10-01',
      checkOut: '2026-10-05',
      adults: 2,
      children: 1,
    });
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/reservations/quote');
    expect(calls[0].body).toEqual({ listingId: 4118, checkIn: '2026-10-01', checkOut: '2026-10-05', adults: 2, children: 1 });
    expect(res.available).toBe(true);
    expect(res.total).toBe(880);
  });

  it('create forwards the PMS booking fields unchanged', async () => {
    const { repull, calls } = client({ id: '91', listingId: '4118', status: 'confirmed' }, 201);
    const body = {
      listingId: 4118,
      checkIn: '2026-10-01',
      checkOut: '2026-10-05',
      guest: { firstName: 'Ada', email: 'ada@example.com' },
      adults: 2,
      children: 1,
      totalPrice: 880,
      notes: 'Late arrival',
      unitId: 'u-1',
      status: 'tentative' as const,
      sendConfirmationEmail: false,
    };
    const res = await repull.reservations.create(body, { idempotencyKey: 'k-1' });
    expect(calls[0].url.pathname).toBe('/v1/reservations');
    expect(calls[0].body).toEqual(body);
    expect(res.id).toBe('91');
  });
});

describe('connect.track', () => {
  it('submitCredentials POSTs the Track domain + key to /v1/connect/track/credentials', async () => {
    const answer = {
      provider: 'track',
      connected: true,
      pmsConnectionId: 'pc_1',
      created: true,
      sessionId: null,
      accountInfo: { domain: 'acme.trackhs.com', keyType: 'server' as const, authMode: 'hmac' as const, accountName: 'Acme' },
      firstSync: { queued: true },
    };
    const { repull, calls } = client(answer);
    const body = {
      credentials: {
        domain: 'acme.trackhs.com',
        apiKey: 'trk_live_x',
        apiSecret: 'c2VjcmV0',
        keyType: 'server' as const,
        authMode: 'hmac' as const,
        hmacRealm: 'Acquia',
        secretIsBase64: true,
        paymentTypeId: 7,
        moveReasonId: 3,
      },
    };
    const res = await repull.connect.track.submitCredentials(body);
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/connect/track/credentials');
    expect(calls[0].body).toEqual(body);
    expect(res.accountInfo?.domain).toBe('acme.trackhs.com');
  });

  it('status hits GET /v1/connect/track', async () => {
    const { repull, calls } = client({ provider: 'track', connected: false });
    await repull.connect.track.status();
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.pathname).toBe('/v1/connect/track');
  });
});

describe('guests.update / reviews.reply through a PMS', () => {
  it('update PATCHes /v1/guests/{id} with only the changed fields', async () => {
    const answer = {
      id: 42,
      firstName: 'Ana',
      lastName: 'Lopez',
      contacts: [{ type: 'email' as const, value: 'ana@example.com', isPrimary: true }],
      pms: [{ provider: 'guesty', applied: ['guest'] }],
    };
    const { repull, calls } = client(answer);
    const res = await repull.guests.update(42, { lastName: 'Lopez' }, { idempotencyKey: 'idem-1' });
    expect(calls[0].method).toBe('PATCH');
    expect(calls[0].url.pathname).toBe('/v1/guests/42');
    expect(calls[0].body).toEqual({ lastName: 'Lopez' });
    expect(res.pms?.[0]?.provider).toBe('guesty');
  });

  it('reply returns the PMS the reply went through', async () => {
    const { repull, calls } = client({ id: 'r1', platform: 'airbnb', pms: 'guesty', response: 'Thanks!' });
    const res = await repull.reviews.reply('r1', { message: 'Thanks!' });
    expect(calls[0].url.pathname).toBe('/v1/reviews/r1/reply');
    expect(res.pms).toBe('guesty');
  });
});

describe('hotels / workspaces / billing', () => {
  it('hotels.list and hotels.get read /v1/hotels', async () => {
    const { repull, calls } = client({ data: [{ id: 'booking:123', name: 'Lakeview Inn', source: 'booking', roomTypeCount: 2, unitCount: 12 }] });
    const res = await repull.hotels.list();
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.pathname).toBe('/v1/hotels');
    expect(res.data?.[0]?.unitCount).toBe(12);
    await repull.hotels.get('booking:123');
    expect(calls[1].url.pathname).toBe('/v1/hotels/booking%3A123');
  });

  it('workspaces.list filters by externalRef', async () => {
    const { repull, calls } = client({ data: [], pagination: { nextCursor: null, hasMore: false, total: 0 } });
    await repull.workspaces.list({ externalRef: 'acct_8812' });
    expect(calls[0].url.pathname).toBe('/v1/workspaces');
    expect(calls[0].url.searchParams.get('externalRef')).toBe('acct_8812');
  });

  it('billing.get reads /v1/billing', async () => {
    const { repull, calls } = client({ plan: 'free' });
    const res = await repull.billing.get();
    expect(calls[0].url.pathname).toBe('/v1/billing');
    expect(res.plan).toBe('free');
  });
});

describe('listings.promotions', () => {
  it('calls each promotions endpoint with the right method, path and body', async () => {
    const { repull, calls } = client({ data: {} });
    await repull.listings.promotions.list(30198, { refresh: true });
    await repull.listings.promotions.catalog(30198);
    await repull.listings.promotions.create(30198, { channel: 'airbnb', type: 'top_rated_guests' });
    await repull.listings.promotions.get(30198, '412');
    await repull.listings.promotions.update(30198, '413', { discountPercent: 15, confirmShared: true });
    await repull.listings.promotions.delete(30198, '413');
    await repull.listings.promotions.refresh(30198);
    await repull.listings.promotions.bulk({ listingIds: [30198, 30199], action: 'add', promotion: { channel: 'airbnb', type: 'mobile' } });
    expect(calls.map((c) => `${c.method} ${c.url.pathname}${c.url.search}`)).toEqual([
      'GET /v1/listings/30198/promotions?refresh=true',
      'GET /v1/listings/30198/promotions/catalog',
      'POST /v1/listings/30198/promotions',
      'GET /v1/listings/30198/promotions/412',
      'PATCH /v1/listings/30198/promotions/413',
      'DELETE /v1/listings/30198/promotions/413',
      'POST /v1/listings/30198/promotions/refresh',
      'POST /v1/listings/promotions/bulk',
    ]);
    expect(calls[2].body).toEqual({ channel: 'airbnb', type: 'top_rated_guests' });
    expect(calls[4].body).toEqual({ discountPercent: 15, confirmShared: true });
    expect(calls[7].body).toEqual({ listingIds: [30198, 30199], action: 'add', promotion: { channel: 'airbnb', type: 'mobile' } });
  });
});

describe('channels.vrbo.listings', () => {
  it('list forwards status', async () => {
    const { repull, calls } = client({ data: [] });
    await repull.channels.vrbo.listings.list({ status: 'all' });
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.pathname).toBe('/v1/channels/vrbo/listings');
    expect(calls[0].url.searchParams.get('status')).toBe('all');
  });

  it('content.get reads several sections in one call', async () => {
    const { repull, calls } = client({ listingId: '4118', vrboListingNumber: '123', propertyId: 'p', sections: {} });
    const res = await repull.channels.vrbo.listings.content.get('4118', { sections: 'descriptions,house-rules,fees' });
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.pathname).toBe('/v1/channels/vrbo/listings/4118/content');
    expect(calls[0].url.searchParams.get('sections')).toBe('descriptions,house-rules,fees');
    expect(res.listingId).toBe('4118');
  });

  it('every section reads and writes at its own path, on Airbnb\'s names', async () => {
    // member → [path segment, read method]
    const segments: Record<string, [string, string]> = {
      details: ['details', 'get'],
      story: ['story', 'get'],
      additionalInfo: ['additional-info', 'get'],
      location: ['location', 'get'],
      houseRules: ['house-rules', 'get'],
      bookingSettings: ['booking-settings', 'get'],
      cancellation: ['cancellation', 'get'],
      fees: ['fees', 'get'],
      pricing: ['pricing', 'get'],
      rates: ['rates', 'get'],
      paymentTerms: ['payment-terms', 'get'],
      protection: ['protection', 'get'],
      taxes: ['taxes', 'get'],
      permits: ['permits', 'list'],
      checkinGuide: ['checkin-guide', 'get'],
      amenities: ['amenities', 'list'],
      safetyDisclosures: ['safety-disclosures', 'list'],
      descriptions: ['descriptions', 'list'],
      availability: ['availability', 'get'],
    };
    for (const [member, [segment, read]] of Object.entries(segments)) {
      const { repull, calls } = client({});
      const ns = (repull.channels.vrbo.listings as unknown as Record<string, Record<string, (id: string, b?: unknown) => Promise<unknown>>>)[member];
      await ns[read]('4118');
      await ns.update('4118', { x: 1 });
      expect(calls[0].method).toBe('GET');
      expect(calls[0].url.pathname).toBe(`/v1/channels/vrbo/listings/4118/${segment}`);
      expect(calls[1].method).toBe('PUT');
      expect(calls[1].url.pathname).toBe(`/v1/channels/vrbo/listings/4118/${segment}`);
      expect(calls[1].body).toEqual({ x: 1 });
    }
  });

  it('descriptions: update with the unit, delete a language', async () => {
    const { repull, calls } = client({});
    await repull.channels.vrbo.listings.descriptions.update(4118, { headline: 'Sea-view loft' }, { vrboListingNumber: '321.123.1' });
    await repull.channels.vrbo.listings.descriptions.delete(4118, 'fr-FR');
    expect(calls[0].url.pathname).toBe('/v1/channels/vrbo/listings/4118/descriptions');
    expect(calls[0].url.searchParams.get('vrboListingNumber')).toBe('321.123.1');
    expect(calls[0].body).toEqual({ headline: 'Sea-view loft' });
    expect([calls[1].method, calls[1].url.searchParams.get('locale')]).toEqual(['DELETE', 'fr-FR']);
  });

  it('photos and rooms use Airbnb\'s verbs', async () => {
    const { repull, calls } = client({});
    const l = repull.channels.vrbo.listings;
    await l.photos.add('4118', { photos: [{ url: 'https://cdn.example.com/a.jpg' }] });
    await l.photos.update('4118', { photo_id: 'p1', sort_order: 1 });
    await l.photos.delete('4118', 'p1,p2');
    await l.photos.order('4118', { photo_ids: ['p2', 'p1'] });
    await l.photos.setCover('4118', { photo_id: 'p2' });
    await l.rooms.add('4118', { room_type: 'bedroom', beds: [{ type: 'king_bed', quantity: 1 }] });
    await l.rooms.update('4118', 'r1', { name: 'Loft' });
    await l.rooms.delete('4118', 'r1');
    expect(calls.map((c) => `${c.method} ${c.url.pathname}${c.url.search}`)).toEqual([
      'POST /v1/channels/vrbo/listings/4118/photos',
      'PATCH /v1/channels/vrbo/listings/4118/photos',
      'DELETE /v1/channels/vrbo/listings/4118/photos?photoId=p1%2Cp2',
      'PUT /v1/channels/vrbo/listings/4118/photos/order',
      'PUT /v1/channels/vrbo/listings/4118/photos/cover',
      'POST /v1/channels/vrbo/listings/4118/rooms',
      'PUT /v1/channels/vrbo/listings/4118/rooms?roomId=r1',
      'DELETE /v1/channels/vrbo/listings/4118/rooms?roomId=r1',
    ]);
  });

  it('the listing, its actions, map and connection', async () => {
    const { repull, calls } = client({});
    const l = repull.channels.vrbo.listings;
    await l.get('4118', { include: 'content' });
    await l.unlist('4118');
    await l.push('4118', { sections: ['descriptions'] });
    await l.map({ vrboListingNumber: '5506023', listingId: 4118 });
    await repull.channels.vrbo.connection();
    await l.checkoutGuide.get('4118');
    await l.availability.job('4118', '77');
    expect(calls.map((c) => `${c.method} ${c.url.pathname}`)).toEqual([
      'GET /v1/channels/vrbo/listings/4118',
      'POST /v1/channels/vrbo/listings/4118',
      'POST /v1/channels/vrbo/listings/4118',
      'POST /v1/channels/vrbo/listings/map',
      'GET /v1/channels/vrbo/connection',
      'GET /v1/channels/vrbo/listings/4118/checkout-guide',
      'GET /v1/channels/vrbo/listings/4118/availability',
    ]);
    expect([calls[1].body, calls[2].body]).toEqual([{ action: 'unlist' }, { action: 'push', sections: ['descriptions'] }]);
    expect(calls[6].url.searchParams.get('jobId')).toBe('77');
  });

  it('a booking: read, options, actions, alterations', async () => {
    const { repull, calls } = client({});
    const v = repull.channels.vrbo;
    await v.reservations.get('HA-C3WBX1');
    await v.reservations.get('HA-C3WBX1', { options: 'cancel' });
    await v.reservations.action('HA-C3WBX1', { action: 'cancel', reason: 'dates-booked-on-another-platform', message: 'Sorry, these dates were booked elsewhere.', preview: true });
    await v.alterations.create({ confirmation_code: 'HA-C3WBX1', check_out: '2026-12-26', preview: true });
    expect(calls.map((c) => `${c.method} ${c.url.pathname}${c.url.search}`)).toEqual([
      'GET /v1/channels/vrbo/reservations/HA-C3WBX1',
      'GET /v1/channels/vrbo/reservations/HA-C3WBX1?options=cancel',
      'POST /v1/channels/vrbo/reservations/HA-C3WBX1',
      'POST /v1/channels/vrbo/alterations',
    ]);
    expect(calls[2].body).toMatchObject({ action: 'cancel', preview: true });
    expect(calls[3].body).toEqual({ confirmation_code: 'HA-C3WBX1', check_out: '2026-12-26', preview: true });
  });

  it('the payout ledger: list and refresh', async () => {
    const { repull, calls } = client({});
    await repull.channels.vrbo.transactions.list({ status: 'COMPLETED', limit: 100 });
    await repull.channels.vrbo.transactions.refresh({}, { account_id: 'vrbo:7001234' });
    expect(calls.map((c) => `${c.method} ${c.url.pathname}${c.url.search}`)).toEqual([
      'GET /v1/channels/vrbo/transactions?status=COMPLETED&limit=100',
      'POST /v1/channels/vrbo/transactions?account_id=vrbo%3A7001234',
    ]);
  });

  it('rates.get forwards the date window', async () => {
    const { repull, calls } = client({});
    await repull.channels.vrbo.listings.rates.get('4118', { start: '2026-12-01', end: '2026-12-31' });
    expect(calls[0].url.pathname).toBe('/v1/channels/vrbo/listings/4118/rates');
    expect(calls[0].url.searchParams.get('start')).toBe('2026-12-01');
    expect(calls[0].url.searchParams.get('end')).toBe('2026-12-31');
  });

  it('videos list / add / delete', async () => {
    const { repull, calls } = client({});
    await repull.channels.vrbo.listings.videos.list('4118');
    await repull.channels.vrbo.listings.videos.add('4118', { url: 'https://youtu.be/abc' });
    await repull.channels.vrbo.listings.videos.delete('4118', 'v1');
    expect(calls.map((c) => c.method)).toEqual(['GET', 'POST', 'DELETE']);
    for (const c of calls) expect(c.url.pathname).toBe('/v1/channels/vrbo/listings/4118/videos');
    expect(calls[1].body).toEqual({ url: 'https://youtu.be/abc' });
    expect(calls[2].url.searchParams.get('videoId')).toBe('v1');
  });
});

describe('listings.publishToVrbo', () => {
  it('starts the publish job and polls it by jobId', async () => {
    const { repull, calls } = client({ job: { jobId: 'j1' } }, 202);
    await repull.listings.publishToVrbo(4118, { accountId: 'vrbo:13' });
    await repull.listings.getVrboPublishJob(4118, 'j1');
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/listings/4118/publish/vrbo');
    expect(calls[0].body).toEqual({ accountId: 'vrbo:13' });
    expect(calls[1].method).toBe('GET');
    expect(calls[1].url.pathname).toBe('/v1/listings/4118/publish/vrbo');
    expect(calls[1].url.searchParams.get('jobId')).toBe('j1');
  });
});

describe('channels.booking.properties rooms', () => {
  it('roomNames GETs the names of a room, passing unitTypeId and hotel_id as query params', async () => {
    const { repull, calls } = client({ names: [], unitTypes: [] });
    await repull.channels.booking.properties.roomNames('4118', '123456701', { unitTypeId: 29, hotel_id: '1234567' });
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.pathname).toBe('/v1/channels/booking/properties/4118/rooms/123456701/names');
    expect(calls[0].url.searchParams.get('unitTypeId')).toBe('29');
    expect(calls[0].url.searchParams.get('hotel_id')).toBe('1234567');
  });

  it('renameRoom PATCHes only the name fields, with hotelId as ?hotel_id=', async () => {
    const { repull, calls } = client({ changed: true });
    await repull.channels.booking.properties.renameRoom('4118', '123456701', { unitNameId: 865 }, { hotelId: '1234567' });
    expect(calls[0].method).toBe('PATCH');
    expect(calls[0].url.pathname).toBe('/v1/channels/booking/properties/4118/rooms/123456701');
    expect(calls[0].url.searchParams.get('hotel_id')).toBe('1234567');
    expect(calls[0].body).toEqual({ unitNameId: 865 });
  });

  it('renameRoom sends no query string when hotelId is not given', async () => {
    const { repull, calls } = client({ changed: false });
    await repull.channels.booking.properties.renameRoom('4118', '123456701', { name: 'One-Bedroom Apartment' });
    expect(calls[0].url.search).toBe('');
  });
});

describe('transactions', () => {
  it('list forwards the new ledger filters and returns dataFreshness', async () => {
    const { repull, calls } = client({
      data: [{ transactionId: 't1', account: { provider: 'airbnb', externalAccountId: '79730216' } }],
      pagination: { nextCursor: null, hasMore: false },
      dataFreshness: { stale: false, reason: 'ok' },
    });
    const res = await repull.transactions.list({
      platform: 'expedia',
      account: 'airbnb:79730216',
      account_id: '79730216',
      start_date: '2026-12-01',
      end_date: '2026-12-31',
      payout_id: 'p_1',
      confirmation_code: 'HMABC123',
      include_total: false,
    });
    expect(calls[0].method).toBe('GET');
    expect(calls[0].url.pathname).toBe('/v1/transactions');
    const q = calls[0].url.searchParams;
    expect(q.get('platform')).toBe('expedia');
    expect(q.get('account')).toBe('airbnb:79730216');
    expect(q.get('account_id')).toBe('79730216');
    expect(q.get('start_date')).toBe('2026-12-01');
    expect(q.get('end_date')).toBe('2026-12-31');
    expect(q.get('payout_id')).toBe('p_1');
    expect(q.get('confirmation_code')).toBe('HMABC123');
    expect(q.get('include_total')).toBe('false');
    expect(res.dataFreshness?.reason).toBe('ok');
    expect(res.data[0].account?.provider).toBe('airbnb');
  });

  it('refresh POSTs the body to /v1/transactions/refresh', async () => {
    const { repull, calls } = client({ accounts: [{ platform: 'vrbo', status: 'queued', jobId: 'j1' }] });
    const res = await repull.transactions.refresh({ platform: 'vrbo', start_date: '2026-11-01' });
    expect(calls[0].method).toBe('POST');
    expect(calls[0].url.pathname).toBe('/v1/transactions/refresh');
    expect(calls[0].body).toEqual({ platform: 'vrbo', start_date: '2026-11-01' });
    expect(res.accounts[0].status).toBe('queued');
  });

  it('refresh with no arguments sends an empty body (every connected account)', async () => {
    const { repull, calls } = client({ accounts: [] });
    await repull.transactions.refresh();
    expect(calls[0].body).toEqual({});
  });
});
