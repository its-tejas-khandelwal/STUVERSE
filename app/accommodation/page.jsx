'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiPlus, FiMapPin } from 'react-icons/fi';
import ListingCard from '@/components/ListingCard';

export default function AccommodationPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ location: '', minPrice: '', maxPrice: '' });

  const fetchListings = async () => {
    setLoading(true);
    const params = new URLSearchParams({ type: 'accommodation' });
    if (filters.location) params.set('location', filters.location);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    const res = await fetch(`/api/listings?${params.toString()}`);
    const data = await res.json();
    setListings(data.listings || []);
    setLoading(false);
  };

  useEffect(() => { fetchListings(); }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold">Find your <span className="text-gradient">stay</span></h1>
          <p className="opacity-70 mt-2">Hostels, PGs, flats and roommates near your campus.</p>
        </div>
        <Link href="/accommodation/new" className="btn-neon flex items-center gap-2 w-fit">
          <FiPlus /> Post a Listing
        </Link>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); fetchListings(); }}
        className="glass rounded-2xl p-4 mb-8 grid sm:grid-cols-4 gap-3"
      >
        <div className="sm:col-span-2 flex items-center gap-2 bg-white/5 rounded-xl px-3">
          <FiMapPin className="opacity-60" />
          <input
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            placeholder="City, area or college"
            className="flex-1 bg-transparent outline-none py-2"
          />
        </div>
        <input
          type="number"
          placeholder="Min ₹"
          value={filters.minPrice}
          onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
          className="bg-white/5 rounded-xl px-3 py-2 outline-none"
        />
        <input
          type="number"
          placeholder="Max ₹"
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          className="bg-white/5 rounded-xl px-3 py-2 outline-none"
        />
        <button type="submit" className="btn-neon sm:col-span-4">Search</button>
      </form>

      {loading ? (
        <div className="text-center py-20 opacity-70">Loading…</div>
      ) : listings.length === 0 ? (
        <div className="glass rounded-3xl p-12 text-center">
          <p className="text-lg opacity-80 mb-4">No accommodations match — be the first to post one.</p>
          <Link href="/accommodation/new" className="btn-neon inline-flex items-center gap-2">
            <FiPlus /> Add a listing
          </Link>
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {listings.map((l) => (
            <ListingCard key={l._id} listing={l} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
