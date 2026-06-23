import { useState, useRef, useEffect } from 'react';
import type { Dish } from '../types';
import { Pencil, Trash2, Power, MoreVertical, Copy, Eye, Clock } from 'lucide-react';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from './ConfirmDialog';

interface DishCardProps {
  dish: Dish;
  onEdit: () => void;
}

const DishCard = ({ dish, onEdit }: DishCardProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { addToast } = useToast();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = async () => {
    try {
      await api.patch(`/dishes/${dish._id}/toggle`);
      addToast(`Dish ${dish.isPublished ? 'unpublished' : 'published'} successfully`, 'success');
    } catch (err) {
      addToast('Failed to toggle status', 'error');
    }
    setDropdownOpen(false);
  };

  const handleDeleteClick = () => {
    setDropdownOpen(false);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await api.delete(`/dishes/${dish._id}`);
      addToast('Dish deleted successfully', 'success');
    } catch (err) {
      addToast('Failed to delete dish', 'error');
    }
    setShowConfirm(false);
  };

  const handleDuplicate = async () => {
    try {
      await api.post('/dishes', { ...dish, dishName: `${dish.dishName} (Copy)`, _id: undefined });
      addToast('Dish duplicated successfully', 'success');
    } catch (err) {
      addToast('Failed to duplicate dish', 'error');
    }
    setDropdownOpen(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="bg-card-bg rounded-2xl overflow-hidden border border-[var(--border-color)] shadow-sm hover:shadow-xl transition-all group flex flex-col h-full"
    >
      <div className="relative h-56 overflow-hidden bg-[var(--bg-main)]">
        <img 
          src={dish.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'} 
          alt={dish.dishName} 
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${!dish.isPublished ? 'grayscale opacity-70' : ''}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="absolute top-3 left-3 flex gap-2">
          {dish.isPublished ? (
            <span className="bg-green-500/90 backdrop-blur text-white text-xs font-bold px-2.5 py-1 rounded shadow-sm border border-white/20">
              PUBLISHED
            </span>
          ) : (
            <span className="bg-orange-500/90 backdrop-blur text-white text-xs font-bold px-2.5 py-1 rounded shadow-sm border border-white/20">
              DRAFT
            </span>
          )}
        </div>
        
        <div className="absolute top-3 right-3 text-white text-xs font-bold bg-black/60 backdrop-blur-md px-2.5 py-1 rounded border border-white/10">
          {dish.category}
        </div>
        
        {/* Quick Actions Dropdown */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity" ref={dropdownRef}>
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="p-2 bg-black/60 backdrop-blur hover:bg-black/80 text-white rounded-lg border border-white/10 shadow-lg transition-colors cursor-pointer"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute bottom-full right-0 mb-2 w-48 bg-card-bg border border-[var(--border-color)] rounded-xl shadow-2xl overflow-hidden py-1 z-20"
              >
                <div className="px-3 py-2 border-b border-[var(--border-color)]">
                  <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Actions</span>
                </div>
                <button onClick={() => { onEdit(); setDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-[var(--bg-main)] flex items-center gap-2 cursor-pointer transition-colors"><Pencil className="w-4 h-4" /> Edit Details</button>
                <button onClick={() => { setDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-[var(--bg-main)] flex items-center gap-2 cursor-pointer transition-colors"><Eye className="w-4 h-4" /> View Details</button>
                <button onClick={handleToggle} className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-[var(--bg-main)] flex items-center gap-2 cursor-pointer transition-colors"><Power className="w-4 h-4" /> {dish.isPublished ? 'Unpublish' : 'Publish'}</button>
                <button onClick={handleDuplicate} className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-[var(--bg-main)] flex items-center gap-2 cursor-pointer transition-colors"><Copy className="w-4 h-4" /> Duplicate</button>
                <div className="border-t border-[var(--border-color)] my-1"></div>
                <button onClick={handleDeleteClick} className="w-full text-left px-4 py-2 text-sm text-accent-red hover:bg-accent-red/10 flex items-center gap-2 cursor-pointer transition-colors"><Trash2 className="w-4 h-4" /> Delete Dish</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col bg-card-bg">
        <div className="flex justify-between items-start mb-2 gap-4">
          <h3 className="text-lg font-bold text-text-primary leading-tight flex-1">{dish.dishName}</h3>
          <span className="font-bold text-lg bg-gradient-to-r from-accent-red to-red-600 bg-clip-text text-transparent">${dish.price.toFixed(2)}</span>
        </div>
        
        <p className="text-text-secondary text-sm mb-4 line-clamp-2 leading-relaxed flex-1">
          {dish.description}
        </p>
        
        <div className="flex justify-between items-center pt-4 border-t border-[var(--border-color)] mt-auto text-xs text-text-secondary">
          <div className="flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5" />
            <span>Updated {new Date(dish.updatedAt || dish.createdAt || Date.now()).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <ConfirmDialog 
        isOpen={showConfirm}
        title="Delete Dish"
        message={`Are you sure you want to delete "${dish.dishName}"? This action cannot be undone.`}
        confirmText="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </motion.div>
  );
};

export default DishCard;
