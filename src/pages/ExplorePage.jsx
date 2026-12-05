import EventCard from '@/components/EventCard';
import EventFilterBar from '@/components/EventFilters';
import Skeleton from '@/components/Skeleton';
import { useEventFilters } from '@/hooks/useEventFilters';
import api from '@/lib/axios';
import { setFormat, setIsPaid } from '@/store/slices/filterSlice';
import { Calendar, MapPin, Search, Tag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router';

export default function ExplorePage() {

  const [event, setEvent] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pagination, setPagination] = useState({});
  const [isMoreLoading, setIsMoreLoading] = useState(false);

  const { updateParams, filters, apiQueryString, searchParams } = useEventFilters()

  const { ref, inView } = useInView({
    threshold: 0
  })

  const activeRequest = useRef(0);

  async function fetchEvents(page = 1, append = false) {

    const thisRequest = ++activeRequest.current;

    if (page === 1) {
      setIsLoading(true)
    }
    else {
      setIsMoreLoading(true)
    }

    try {

      const response = await api.get(`/api/events?${apiQueryString()}&page=${page}`);

      if (thisRequest !== activeRequest.current) {
        return
      }
      setPagination(response.pagination);

      if (append) {
        setEvent((prev) => [...prev, ...response.data]);
      }
      else {
        setEvent(response.data)
      }

    } catch (error) { }

    setIsLoading(false);
    setIsMoreLoading(false);
  }

  useEffect(() => {
    fetchEvents(1, false);
  }, [filters])



  useEffect(() => {

    if (inView && !isLoading && !isMoreLoading && pagination.hasMore) {
      const timer = setTimeout(() => {
        fetchEvents(pagination.nextPage, true)
      }, 200);
      return () => clearTimeout(timer);
    }

  }, [inView])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-20">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111] tracking-tight">
          Explore Curated Gatherings
        </h1>
        <p className="text-sm text-stone-600">
          Discover summits, masterclasses, acoustic shows, and retreats across India
        </p>
      </div>

      {/* Filter and Search Bar */}
      <EventFilterBar />

      {/* Results Header with Active Filter Tags */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-500 pt-2 border-b border-[#EBE8DF] pb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span>
            Showing <strong className="text-stone-800">{event.length}</strong> events of {pagination.total}
          </span>

          {
            filters.city && filters.city !== "All" &&
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 text-[#C2410C] border border-orange-200">
              <MapPin className="w-3.5 h-3.5" />
              <span>City: {filters.city}</span>
              <button
                type="button"
                className="hover:text-rose-700 ml-0.5 cursor-pointer"
                aria-label="Remove city filter"
              >
                <X className="w-3.5 h-3.5" onClick={()=> updateParams({city : ""})}/>
              </button>
            </span>
          }
          
          {
            filters.category && 
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-800 border border-stone-200">
            <Tag className="w-3.5 h-3.5" />
            <span>Category: {filters.category}</span>
            <button
              type="button"
              className="hover:text-rose-700 ml-0.5 cursor-pointer"
              aria-label="Remove category filter"
            >
              <X className="w-3.5 h-3.5" onClick={()=> updateParams({category : ""})}/>
            </button>
          </span>
          }

          {
            filters.startDate && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-800 border border-stone-200">
            <Calendar className="w-3.5 h-3.5" />
            <span>Dates: {filters.startDate}
              {
                filters.startDate!==filters.endDate ? ` to ${filters.endDate}` : ""
              }
            </span>
            <button
              type="button"
              className="hover:text-rose-700 ml-0.5 cursor-pointer"
              aria-label="Remove category filter"
            >
              <X className="w-3.5 h-3.5" onClick={()=> updateParams({startDate : "" , endDate : ""})}/>
            </button>
          </span>
          }
        </div>
      </div>

      {/* Events Grid */}
      <div className="space-y-10">

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} />
            ))}
          </div>
        ) : event.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {
                event.map((e, i) => {
                  return <EventCard key={i} event={e} />
                })
              }

            </div>
            ) : (
          <div className="bg-white rounded-3xl border border-[#EBE8DF] p-12 text-center max-w-lg mx-auto space-y-4 shadow-subtle">
            <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center mx-auto text-stone-400">
              <Search className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-base text-stone-900">
                No events matched your criteria
              </h3>
              <p className="text-xs text-stone-500">
                Try adjusting your search terms, changing the city filter, or
                broadening the date range.
              </p>
            </div>
          </div>
        )
          
        }

        {/* Bottom indicator */}
        <div ref={ref} className="py-6 flex justify-center">
          {pagination.hasMore && (
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <span className="w-4 h-4 border-2 border-[#E65100] border-t-transparent rounded-full animate-spin" />
              <span>Unfolding more community gatherings...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}