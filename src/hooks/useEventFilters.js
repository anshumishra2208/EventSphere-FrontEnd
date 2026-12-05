import { useMemo } from "react";
import { useSearchParams } from "react-router"
export function useEventFilters() {

    const [searchParams, setSearchParams] = useSearchParams()

    function updateParams(update) {

        const params = new URLSearchParams(searchParams);

        Object.entries(update).forEach(([key, val]) => {

            if (val !== null && val !== undefined && val !== "") {
                params.set(key, String(val));
            }

            else {
                params.delete(key)
            }
            setSearchParams(params)
        })

    }

    const filters = useMemo(() => {

        const isPaid = searchParams.get("isPaid");

        return {
            format: searchParams.get("format") || "",
            isPaid: isPaid === "true" ? true : isPaid === "false" ? false : "",
            category: searchParams.get("category") || "",
            search: searchParams.get("search") || "",
            city: searchParams.get("city") || "",
            sort: searchParams.get("sort") || "startDate",
            order: searchParams.get("order") || "asc",
            startDate: searchParams.get("startDate") || null,
            endDate: searchParams.get("endDate") || null
        }
    }, [searchParams])



    function apiQueryString() {

        const params = new URLSearchParams();
        if (filters.format) {
            params.set("format", filters.format)
        }
        if (filters.isPaid !== undefined && filters.isPaid !== null && filters.isPaid !== "") {
            params.set("isPaid", String(filters.isPaid))
        }
        if (filters.category) {
            params.set("category", filters.category)
        }
        if (filters.search) {
            params.set("search", filters.search)
        }
        if (filters.city && filters.city !== "All") {
            params.set("city", filters.city);
        }
        if (filters.sort) {
            params.set("sort", filters.sort)
        }
        if (filters.order) {
            params.set("order", filters.order)
        }
        if (filters.startDate) {
            params.set("startDate", filters.startDate)
        }
        if (filters.endDate) {
            params.set("endDate", filters.endDate)
        }
        return params.toString()
    }

    const hasActiveFilters = Boolean(
        filters.format || filters.category || filters.isPaid !== "" || filters.search || filters.city ||
        filters.sort !== "startDate" || filters.order !== "asc" || filters.startDate || filters.endDate
    )

    function handleReset() {

        setSearchParams(new URLSearchParams)
    }

    return {
        updateParams,
        filters,
        apiQueryString,
        searchParams,
        hasActiveFilters,
        handleReset
    }
}