import { useQuery } from "@tanstack/react-query";
import { apiUrl } from "@/lib/apiUrl";

const fetchGoogleLocalRating = async () => {
    const response = await fetch(apiUrl("/api/google-rating/stored"));

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch Google Local rating.");
    }

    const payload = await response.json();
    return payload.data;
};

function useRating() {
    return useQuery({
        queryKey: ["googleLocalRating"],
        queryFn: fetchGoogleLocalRating,
        staleTime: 1000 * 60 * 60,
        refetchOnWindowFocus: false,
    });
}

export default useRating;
