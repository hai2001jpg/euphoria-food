import { APIProvider, AdvancedMarker, Map, Pin } from "@vis.gl/react-google-maps";
import useRating from "@/hooks/useRating";

const EUPHORIA_POSITION = { lat: 48.717662, lng: 21.261685 };
const GOOGLE_MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Euphoria%20Bistro%20Ko%C5%A1ice";
const FALLBACK_PLACE = {
    title: "Euphoria Bistro",
    address: "Námestie osloboditeľov 22, 040 01 Košice",
};

function GoogleMaps({ className = "" }) {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID";

    const { data: googleLocalRating, isLoading } = useRating();

    const place = googleLocalRating?.restaurant;
    const rating = place?.rating;
    const reviews = place?.reviews;

    if (!apiKey || !mapId) {
        return null;
    }

    return (
        <div className={`relative h-full w-full overflow-hidden ${className}`.trim()}>
            <APIProvider apiKey={apiKey}>
                <Map
                    mapId={mapId}
                    defaultCenter={EUPHORIA_POSITION}
                    defaultZoom={17}
                    gestureHandling="cooperative"
                    disableDefaultUI
                    zoomControl
                    style={{ width: "100%", height: "100%" }}
                >
                    <AdvancedMarker position={EUPHORIA_POSITION} title="Euphoria Bistro">
                        <Pin background="red" borderColor="#f5e4b2" glyphColor="#24170a" />
                    </AdvancedMarker>
                </Map>
            </APIProvider>

            <div className="pointer-events-none absolute inset-0 bg-black/20" />

            {/* card with place details */}
            <article className="absolute top-3 left-3 z-10 flex max-w-[calc(100%-1.5rem)] flex-col gap-2 border border-white/10 bg-secondary/80 p-3 shadow-[0_16px_44px_rgba(0,0,0,0.32)] backdrop-blur-md sm:top-4 sm:left-4 sm:w-72">
                <div className="flex min-w-0 flex-col gap-0.5">
                    <h3 className="truncate font-sans text-sm leading-tight font-semibold text-white">
                        {place?.title || FALLBACK_PLACE.title}
                    </h3>
                    <p className="truncate font-sans text-[0.7rem] leading-4 text-white/65">
                        {place?.address || FALLBACK_PLACE.address}
                    </p>
                </div>

                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xs leading-none text-white/80">
                    <span className="shrink-0 font-semibold text-primary">
                        {isLoading ? "Načítavam..." : rating ? `${rating} / 5` : "Hodnotenie je nedostupné"}
                    </span>
                    {reviews ? <span className="truncate text-white/45">({reviews} recenzií)</span> : null}
                </div>

                <a
                    href={GOOGLE_MAPS_URL}
                    className="w-fit bg-primary px-3 py-1.5 font-sans text-[0.62rem] leading-none font-semibold tracking-[0.08em] text-secondary uppercase transition duration-300 hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    rel="noreferrer"
                    target="_blank"
                >
                    Otvoriť v Mapách Google
                </a>
            </article>
        </div>
    );
}

export default GoogleMaps;
