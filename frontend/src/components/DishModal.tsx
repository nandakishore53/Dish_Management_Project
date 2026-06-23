import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Dish } from '../types';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

interface DishModalProps {
  isOpen: boolean;
  onClose: () => void;
  dish?: Dish | null;
}

const DishModal = ({ isOpen, onClose, dish }: DishModalProps) => {
  const [formData, setFormData] = useState({
    dishName: '',
    imageUrl: '',
    description: '',
    category: '',
    price: 0,
    isPublished: true
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (dish) {
      setFormData({
        dishName: dish.dishName,
        imageUrl: dish.imageUrl,
        description: dish.description,
        category: dish.category,
        price: dish.price,
        isPublished: dish.isPublished
      });
    }
  }, [dish]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
              type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (dish) {
        await api.put(`/dishes/${dish._id}`, formData);
      } else {
        await api.post('/dishes', formData);
      }
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="bg-card-bg w-full max-w-2xl rounded-xl border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="flex justify-between items-center p-6 border-b border-white/5 bg-white/5">
            <h2 className="text-xl font-bold">{dish ? 'Edit Dish' : 'Add New Dish'}</h2>
            <button 
              onClick={onClose}
              className="p-2 text-text-secondary hover:text-white rounded-md bg-white/5 hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="overflow-y-auto p-6">
            <form id="dishForm" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Dish Name *</label>
                  <input
                    type="text"
                    name="dishName"
                    value={formData.dishName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-dark-bg border border-white/10 rounded-md focus:border-accent-red focus:ring-1 focus:ring-accent-red outline-none transition-colors"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Category *</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-dark-bg border border-white/10 rounded-md focus:border-accent-red focus:ring-1 focus:ring-accent-red outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Price ($) *</label>
                  <input
                    type="number"
                    name="price"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-dark-bg border border-white/10 rounded-md focus:border-accent-red focus:ring-1 focus:ring-accent-red outline-none transition-colors"
                  />
                </div>
                
                {!dish && (
                  <div className="space-y-2 flex items-center h-full pt-6">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="isPublished"
                        checked={formData.isPublished}
                        onChange={handleChange}
                        className="w-4 h-4 bg-dark-bg border border-white/10 rounded text-accent-red focus:ring-accent-red focus:ring-offset-dark-bg cursor-pointer"
                      />
                      <span className="text-sm font-medium">Publish immediately</span>
                    </label>
                  </div>
                )}
                
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-text-secondary">Image URL *</label>
                  <input
                    type="url"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-dark-bg border border-white/10 rounded-md focus:border-accent-red focus:ring-1 focus:ring-accent-red outline-none transition-colors"
                  />
                  {formData.imageUrl && (
                    <div className="mt-4 h-40 rounded-lg overflow-hidden border border-white/5 bg-black w-full max-w-sm">
                      <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Invalid+Image+URL')} />
                    </div>
                  )}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-text-secondary">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 bg-dark-bg border border-white/10 rounded-md focus:border-accent-red focus:ring-1 focus:ring-accent-red outline-none transition-colors resize-none"
                  ></textarea>
                </div>
              </div>
            </form>
          </div>
          
          <div className="p-6 border-t border-white/5 bg-white/5 flex justify-end gap-3 mt-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-md bg-white/5 text-text-primary hover:bg-white/10 transition-colors font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="dishForm"
              disabled={loading}
              className="px-5 py-2 rounded-md bg-accent-red hover:bg-red-700 text-white transition-colors font-medium disabled:opacity-50 cursor-pointer flex items-center justify-center min-w-[120px]"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : dish ? 'Update Dish' : 'Create Dish'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default DishModal;
