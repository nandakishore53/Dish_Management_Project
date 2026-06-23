import { useState, useMemo } from 'react';
import { Search, Plus, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import DishCard from '../components/DishCard';
import DishModal from '../components/DishModal';
import type { Dish } from '../types';
import { io } from 'socket.io-client';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SOCKET_URL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000';

// Skeleton for loading state
const SkeletonCard = () => (
  <div className="bg-card-bg rounded-2xl overflow-hidden border border-[var(--border-color)] h-[380px] animate-pulse">
    <div className="h-56 bg-[var(--bg-main)]"></div>
    <div className="p-5 space-y-4">
      <div className="flex justify-between"><div className="h-5 bg-[var(--bg-main)] w-1/2 rounded"></div><div className="h-5 bg-[var(--bg-main)] w-1/4 rounded"></div></div>
      <div className="space-y-2"><div className="h-3 bg-[var(--bg-main)] w-full rounded"></div><div className="h-3 bg-[var(--bg-main)] w-4/5 rounded"></div></div>
      <div className="pt-4 mt-6 border-t border-[var(--border-color)]"><div className="h-3 bg-[var(--bg-main)] w-1/3 rounded"></div></div>
    </div>
  </div>
);

const DishList = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('latest');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);

  const { data, isLoading } = useQuery<Dish[]>({
    queryKey: ['dishes'],
    queryFn: async () => {
      const res = await api.get('/dishes');
      return res.data;
    }
  });

  useEffect(() => {
    if (data) setDishes(data);
  }, [data]);

  useEffect(() => {
    const socket = io(SOCKET_URL);
    socket.on('dishCreated', (dish) => setDishes(prev => [dish, ...prev]));
    socket.on('dishUpdated', (updatedDish) => setDishes(prev => prev.map(d => d._id === updatedDish._id ? updatedDish : d)));
    const handleToggle = (updatedDish: Dish) => setDishes(prev => prev.map(d => d._id === updatedDish._id ? updatedDish : d));
    socket.on('dishPublished', handleToggle);
    socket.on('dishUnpublished', handleToggle);
    socket.on('dishDeleted', (id) => setDishes(prev => prev.filter(d => d._id !== id)));
    return () => { socket.disconnect(); };
  }, []);

  const categories = ['all', ...Array.from(new Set(dishes.map(d => d.category)))];

  const processedDishes = useMemo(() => {
    let result = dishes.filter(dish => {
      const matchSearch = dish.dishName.toLowerCase().includes(search.toLowerCase()) || dish.category.toLowerCase().includes(search.toLowerCase());
      const matchPub = filter === 'all' || (filter === 'published' ? dish.isPublished : !dish.isPublished);
      const matchCat = categoryFilter === 'all' || dish.category === categoryFilter;
      return matchSearch && matchPub && matchCat;
    });

    result.sort((a, b) => {
      if (sortOrder === 'latest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortOrder === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortOrder === 'price-low') return a.price - b.price;
      if (sortOrder === 'price-high') return b.price - a.price;
      if (sortOrder === 'name') return a.dishName.localeCompare(b.dishName);
      return 0;
    });

    return result;
  }, [dishes, search, filter, categoryFilter, sortOrder]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Dish Catalogue</h1>
          <p className="text-text-secondary mt-1">Manage and organize your restaurant offerings.</p>
        </div>
        <button onClick={() => { setEditingDish(null); setIsModalOpen(true); }} className="bg-accent-red hover:bg-[#b0070f] text-white px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all shadow-md hover:shadow-lg hover:shadow-accent-red/20 font-medium cursor-pointer">
          <Plus className="w-5 h-5" /> <span>Add New Dish</span>
        </button>
      </div>

      <div className="bg-card-bg p-4 sm:p-5 rounded-2xl border border-[var(--border-color)] shadow-sm flex flex-col lg:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
          <input type="text" placeholder="Search by dish name or category..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl outline-none focus:border-accent-red focus:ring-1 focus:ring-accent-red transition-all" />
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="relative group min-w-[140px]">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none"><SlidersHorizontal className="w-4 h-4 text-text-secondary" /></div>
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="w-full pl-9 pr-8 py-2.5 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl appearance-none outline-none focus:border-accent-red transition-all cursor-pointer text-sm">
              <option value="all">All Status</option><option value="published">Published</option><option value="unpublished">Draft</option>
            </select>
          </div>
          <div className="relative group min-w-[140px]">
             <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="w-full px-4 pr-8 py-2.5 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl appearance-none outline-none focus:border-accent-red transition-all cursor-pointer text-sm">
              {categories.map(cat => <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}</option>)}
            </select>
          </div>
          <div className="relative group min-w-[150px]">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none"><ArrowUpDown className="w-4 h-4 text-text-secondary" /></div>
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="w-full pl-9 pr-8 py-2.5 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl appearance-none outline-none focus:border-accent-red transition-all cursor-pointer text-sm">
              <option value="latest">Latest First</option><option value="oldest">Oldest First</option><option value="price-high">Price: High to Low</option><option value="price-low">Price: Low to High</option><option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1,2,3,4,5,6,7,8].map(i => <SkeletonCard key={i} />)}
        </div>
      ) : processedDishes.length === 0 ? (
        <div className="text-center py-24 bg-card-bg rounded-2xl border border-[var(--border-color)] shadow-sm">
          <div className="w-20 h-20 bg-[var(--bg-main)] rounded-full flex items-center justify-center mx-auto mb-4 border border-[var(--border-color)]">
            <Search className="w-8 h-8 text-text-secondary" />
          </div>
          <h3 className="text-xl font-bold mb-2">No dishes found</h3>
          <p className="text-text-secondary max-w-sm mx-auto">We couldn't find any dishes matching your current filters and search term.</p>
          <button onClick={() => { setSearch(''); setFilter('all'); setCategoryFilter('all'); }} className="mt-6 text-accent-red font-medium hover:underline cursor-pointer">Clear all filters</button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {processedDishes.map((dish) => (
              <DishCard key={dish._id} dish={dish} onEdit={() => { setEditingDish(dish); setIsModalOpen(true); }} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {isModalOpen && <DishModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} dish={editingDish} />}
    </div>
  );
};
export default DishList;
