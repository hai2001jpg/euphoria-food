const { getFirestore } = require("firebase-admin/firestore");

const SERP_API_ENDPOINT = "https://serpapi.com/search.json";
const FIRESTORE_DATABASE_ID = "euphoria-db";
const REVIEWS_COLLECTION = "reviews";
const GOOGLE_REVIEWS_DOC_ID = "google-maps-latest";
const RATE_LIMITS_COLLECTION = "rateLimits";
const GOOGLE_REVIEWS_FETCH_LIMIT_DOC_ID = "google-reviews-fetches";
const GOOGLE_REVIEWS_DAILY_FETCH_LIMIT = 7;
const TIMEZONE = "Europe/Bratislava";
const MAX_REVIEWS = 3;

class GoogleReviewsDailyFetchLimitError extends Error {
  constructor(dateKey) {
    super(`Daily Google reviews fetch limit exceeded for ${dateKey}.`);
    this.name = "GoogleReviewsDailyFetchLimitError";
    this.statusCode = 429;
    this.code = "GOOGLE_REVIEWS_DAILY_FETCH_LIMIT_EXCEEDED";
  }
}
function normalizeReview(review) {
  return {
    reviewId: review.review_id ?? null,
    rating: review.rating ?? null,
    snippet: review.snippet ?? "",
    isoDate: review.iso_date ?? null,
    date: review.date ?? null,
    likes: review.likes ?? null,
    user: {
      name: review.user?.name ?? "",
      thumbnail: review.user?.thumbnail ?? "",
      link: review.user?.link ?? "",
      contributorId: review.user?.contributor_id ?? "",
    },
  };
}

const getDateKey = () =>
    new Intl.DateTimeFormat("en-CA", {
        timeZone: TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date());

    const getReviewsDocument = () =>
  getFirestore(FIRESTORE_DATABASE_ID)
    .collection(REVIEWS_COLLECTION)
    .doc(GOOGLE_REVIEWS_DOC_ID);

const getFetchLimitDocument = () =>
  getFirestore(FIRESTORE_DATABASE_ID)
    .collection(RATE_LIMITS_COLLECTION)
    .doc(GOOGLE_REVIEWS_FETCH_LIMIT_DOC_ID);

const reserveGoogleReviewsFetch = async () => {
  const db = getFirestore(FIRESTORE_DATABASE_ID);
  const documentRef = getFetchLimitDocument();
  const todayDateKey = getDateKey();

  return db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(documentRef);
    const data = snapshot.exists ? snapshot.data() : {};
    const currentCount = data.date === todayDateKey ? Number(data.count) || 0 : 0;

    if (currentCount >= GOOGLE_REVIEWS_DAILY_FETCH_LIMIT) {
      throw new GoogleReviewsDailyFetchLimitError(todayDateKey);
    }

    const nextCount = currentCount + 1;

    transaction.set(
      documentRef,
      {
        date: todayDateKey,
        count: nextCount,
        limit: GOOGLE_REVIEWS_DAILY_FETCH_LIMIT,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );

    return {
      date: todayDateKey,
      count: nextCount,
      remaining: GOOGLE_REVIEWS_DAILY_FETCH_LIMIT - nextCount,
    };
  });
};

const getGoogleMapsReviews = async () => {
  const apiKey = process.env.SERP_API_KEY;
  const dataId = process.env.GOOGLE_MAPS_DATA_ID;

  if (!apiKey) {
    throw new Error("Missing SERP_API_KEY environment variable.");
  }

  if (!dataId) {
    throw new Error("Missing GOOGLE_MAPS_DATA_ID environment variable.");
  }

  const params = new URLSearchParams({
    engine: "google_maps_reviews",
    sort_by: "newestFirst",
    hl: "sk",
    api_key: apiKey,
    data_id: dataId,
  });

  const response = await fetch(`${SERP_API_ENDPOINT}?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`SERP API reviews request failed with status ${response.status}.`);
  }

  const payload = await response.json();

  if (payload.error) {
    throw new Error(payload.error);
  }

  const reviews = Array.isArray(payload.reviews) ? payload.reviews : [];

  return {
    searchMetadata: {
      id: payload.search_metadata?.id ?? null,
      status: payload.search_metadata?.status ?? null,
      createdAt: payload.search_metadata?.created_at ?? null,
    },
    placeInfo: payload.place_info ?? null,
    reviews: reviews.slice(0, MAX_REVIEWS).map(normalizeReview),
  };
};

const saveGoogleMapsReviews = async () => {
  const fetchLimit = await reserveGoogleReviewsFetch();
  const data = await getGoogleMapsReviews();

  const record = {
    source: "serpapi/google_maps_reviews",
    syncDate: getDateKey(),
    updatedAt: new Date().toISOString(),
    placeInfo: data.placeInfo,
    searchMetadata: data.searchMetadata,
    reviews: data.reviews,
    fetchLimit,
  };

  await getReviewsDocument().set(record, { merge: true });

  return record;
};

const getStoredGoogleMapsReviews = async () => {
  const snapshot = await getReviewsDocument().get();

  if (!snapshot.exists) {
    return null;
  }

  return snapshot.data();
};

const syncGoogleMapsReviewsIfNeeded = async () => {
  const storedReviews = await getStoredGoogleMapsReviews();
  const todayDateKey = getDateKey();

  if (storedReviews?.syncDate === todayDateKey) {
    return storedReviews;
  }

  return saveGoogleMapsReviews();
};

module.exports = {
  GOOGLE_REVIEWS_DAILY_FETCH_LIMIT,
  getGoogleMapsReviews,
  getStoredGoogleMapsReviews,
  reserveGoogleReviewsFetch,
  saveGoogleMapsReviews,
  syncGoogleMapsReviewsIfNeeded,
};