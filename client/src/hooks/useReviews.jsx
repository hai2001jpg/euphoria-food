import { useQuery } from "@tanstack/react-query";
import { apiUrl } from "@/lib/apiUrl";

const fetchGoogleMapsReviews = async () => {
    const response = await fetch(apiUrl("/api/google-reviews/stored"));

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch Google Maps Reviews.");
    }

    const payload = await response.json();
    return payload.data;
};

function useReviews() {
    return useQuery({
        queryKey: ["googleMapsReviews"],
        queryFn: fetchGoogleMapsReviews,
        staleTime: 1000 * 60 * 60,
        refetchOnWindowFocus: false,
    });
}

export default useReviews;
