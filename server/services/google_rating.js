const { getFirestore } = require("firebase-admin/firestore");

const SERP_API_ENDPOINT = "https://serpapi.com/search.json";
const DEFAULT_QUERY = "Euphoria bistro";
const DEFAULT_LOCATION = "Kosice, Kosice Region, Slovakia";
const FIRESTORE_DATABASE_ID = "euphoria-db";
const RATINGS_COLLECTION = "ratings";
const EUPHORIA_RATING_DOC_ID = "euphoria-bistro-google-local";
const RATE_LIMITS_COLLECTION = "rateLimits";
const GOOGLE_RATING_FETCH_LIMIT_DOC_ID = "google-rating-fetches";
const GOOGLE_RATING_DAILY_FETCH_LIMIT = 5;
const TIMEZONE = "Europe/Bratislava";

class GoogleRatingDailyFetchLimitError extends Error {
    constructor(dateKey) {
        super(`Daily Google rating fetch limit exceeded for ${dateKey}.`);
        this.name = "GoogleRatingDailyFetchLimitError";
        this.statusCode = 429;
        this.code = "GOOGLE_RATING_DAILY_FETCH_LIMIT_EXCEEDED";
    }
}

const normalizeLocalResult = (localResult) => {
    if (!localResult) {
        return null;
    }

    return {
        title: localResult.title ?? null,
        placeId: localResult.place_id ?? null,
        rating: localResult.rating ?? null,
        reviews: localResult.reviews ?? null,
        reviewsOriginal: localResult.reviews_original ?? null,
        type: localResult.type ?? null,
        phone: localResult.phone ?? null,
        address: localResult.address ?? null,
        hours: localResult.hours ?? null,
        thumbnail: localResult.thumbnail ?? null,
        website: localResult.website ?? null,
    };
};

const getDateKey = () =>
    new Intl.DateTimeFormat("en-CA", {
        timeZone: TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date());

const getRatingsDocument = () =>
    getFirestore(FIRESTORE_DATABASE_ID)
        .collection(RATINGS_COLLECTION)
        .doc(EUPHORIA_RATING_DOC_ID);

const getFetchLimitDocument = () =>
    getFirestore(FIRESTORE_DATABASE_ID)
        .collection(RATE_LIMITS_COLLECTION)
        .doc(GOOGLE_RATING_FETCH_LIMIT_DOC_ID);

const reserveGoogleRatingFetch = async () => {
    const db = getFirestore(FIRESTORE_DATABASE_ID);
    const documentRef = getFetchLimitDocument();
    const todayDateKey = getDateKey();

    return db.runTransaction(async (transaction) => {
        const documentSnapshot = await transaction.get(documentRef);
        const limitData = documentSnapshot.exists ? documentSnapshot.data() : {};
        const currentCount = limitData.date === todayDateKey
            ? Number(limitData.count) || 0
            : 0;

        if (currentCount >= GOOGLE_RATING_DAILY_FETCH_LIMIT) {
            throw new GoogleRatingDailyFetchLimitError(todayDateKey);
        }

        const nextCount = currentCount + 1;

        transaction.set(
            documentRef,
            {
                date: todayDateKey,
                count: nextCount,
                limit: GOOGLE_RATING_DAILY_FETCH_LIMIT,
                updatedAt: new Date().toISOString(),
            },
            { merge: true }
        );

        return {
            date: todayDateKey,
            count: nextCount,
            remaining: GOOGLE_RATING_DAILY_FETCH_LIMIT - nextCount,
        };
    });
};

const getGoogleLocalRating = async () => {
    const apiKey = process.env.SERP_API_KEY;

    if (!apiKey) {
        throw new Error("Missing SERP_API_KEY environment variable.");
    }

    const params = new URLSearchParams({
        engine: "google_local",
        location: DEFAULT_LOCATION,
        google_domain: "google.sk",
        hl: "sk",
        gl: "sk",
        q: DEFAULT_QUERY,
        api_key: apiKey,
    });

    const response = await fetch(`${SERP_API_ENDPOINT}?${params.toString()}`);

    if (!response.ok) {
        throw new Error(`SERP API request failed with status ${response.status}.`);
    }

    const payload = await response.json();

    if (payload.error) {
        throw new Error(payload.error);
    }

    const localResults = Array.isArray(payload.local_results)
        ? payload.local_results
        : [];

    const primaryResult =
        localResults.find((result) =>
            result.title?.toLowerCase().includes("euphoria")
        ) ?? localResults[0] ?? null;

    return {
        searchMetadata: {
            id: payload.search_metadata?.id ?? null,
            status: payload.search_metadata?.status ?? null,
            createdAt: payload.search_metadata?.created_at ?? null,
        },
        searchParameters: {
            query: payload.search_parameters?.q ?? DEFAULT_QUERY,
            location: payload.search_parameters?.location ?? DEFAULT_LOCATION,
            googleDomain: payload.search_parameters?.google_domain ?? "google.sk",
            language: payload.search_parameters?.hl ?? "sk",
            country: payload.search_parameters?.gl ?? "sk",
        },
        restaurant: normalizeLocalResult(primaryResult),
        localResultsCount: localResults.length,
    };
};

const saveGoogleLocalRating = async () => {
    if (!process.env.SERP_API_KEY) {
        throw new Error("Missing SERP_API_KEY environment variable.");
    }

    const fetchLimit = await reserveGoogleRatingFetch();
    const data = await getGoogleLocalRating();

    if (!data.restaurant) {
        throw new Error("Restaurant data was not found in the Google Local response.");
    }

    const record = {
        source: "serpapi/google_local",
        syncDate: getDateKey(),
        updatedAt: new Date().toISOString(),
        restaurant: data.restaurant,
        searchMetadata: data.searchMetadata,
        searchParameters: data.searchParameters,
        localResultsCount: data.localResultsCount,
        fetchLimit,
    };

    await getRatingsDocument().set(record, { merge: true });

    return record;
};

const getStoredGoogleLocalRating = async () => {
    const documentSnapshot = await getRatingsDocument().get();

    if (!documentSnapshot.exists) {
        return null;
    }

    return documentSnapshot.data();
};

const syncGoogleLocalRatingIfNeeded = async () => {
    const storedRating = await getStoredGoogleLocalRating();
    const todayDateKey = getDateKey();

    if (storedRating?.syncDate === todayDateKey) {
        return storedRating;
    }

    return saveGoogleLocalRating();
};

module.exports = {
    GOOGLE_RATING_DAILY_FETCH_LIMIT,
    getGoogleLocalRating,
    getStoredGoogleLocalRating,
    reserveGoogleRatingFetch,
    saveGoogleLocalRating,
    syncGoogleLocalRatingIfNeeded,
};
