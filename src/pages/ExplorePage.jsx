import EventCard from '@/components/EventCard';
import EventFilterBar from '@/components/EventFilters';
import Skeleton from '@/components/Skeleton';
import api from '@/lib/axios';
import { setFormat, setIsPaid } from '@/store/slices/filterSlice';
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { useSearchParams } from "react-router"

export default function ExplorePage() {

  const [event, setEvent] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pagination, setPagination] = useState({});
  const [isMoreLoading, setIsMoreLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const filter = useSelector((state) => state.filter);
  const dispatch = useDispatch();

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

    const params = new URLSearchParams();
    params.set("page", page);
    if (filter.format) {
      params.set("format", filter.format)
    }
    if (filter.isPaid !== undefined && filter.isPaid !== null && filter.isPaid !== "") {
      params.set("isPaid", String(filter.isPaid))
    }


    try {
      const response = await api.get(`/api/events?${params.toString()}`);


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
  }, [filter.format, filter.isPaid])

  useEffect(() => {
    const urlFormat = searchParams.get("format");
    if (urlFormat) {
      dispatch(setFormat(urlFormat))
    }
    else {
      dispatch(setFormat(""))
    }

    const urlIsPaid = searchParams.get("isPaid");
    if (urlIsPaid) {
      dispatch(setIsPaid(urlIsPaid === "true" ? true : false))
    }
    else{
      dispatch(setIsPaid(""));
    }
  }, [searchParams, dispatch]);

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

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 text-[#C2410C] border border-orange-200">
            <span>📍</span>
            <span>City: Bengaluru</span>
            <button
              type="button"
              className="hover:text-rose-700 ml-0.5 cursor-pointer"
              aria-label="Remove city filter"
            >
              ✕
            </button>
          </span>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-800 border border-stone-200">
            <span className="text-[#E65100]">🏷️</span>
            <span>Category: Technology & AI</span>
            <button
              type="button"
              className="hover:text-rose-700 ml-0.5 cursor-pointer"
              aria-label="Remove category filter"
            >
              ✕
            </button>
          </span>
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
        ) :
          (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {
                event.map((e) => {
                  return <EventCard key={e.id || e._id} event={e} />
                })
              }

            </div>)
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