import { useQuery, useQueryClient } from '@tanstack/react-query';
import { io } from 'socket.io-client';
import { useEffect, useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from 'recharts';
import { Utensils, CheckCircle, XCircle, Grid, Activity, ArrowUpRight } from 'lucide-react';
import api from '../services/api';
import type { Dish } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const SOCKET_URL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000';

interface ActivityItem {
  id: string;
  type: 'created' | 'updated' | 'deleted' | 'published' | 'unpublished';
  message: string;
  time: Date;
}

const StatCardSkeleton = () => (
  <div className="p-6 rounded-2xl bg-card-bg border border-[var(--border-color)] shadow-sm animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="w-12 h-12 bg-[var(--bg-main)] rounded-xl"></div>
    </div>
    <div className="h-4 bg-[var(--bg-main)] w-1/2 rounded mb-2"></div>
    <div className="h-8 bg-[var(--bg-main)] w-1/3 rounded"></div>
  </div>
);

const ChartSkeleton = () => (
  <div className="p-6 rounded-2xl bg-card-bg border border-[var(--border-color)] shadow-sm animate-pulse h-[400px]">
    <div className="h-6 bg-[var(--bg-main)] w-1/3 rounded mb-6"></div>
    <div className="w-full h-[300px] bg-[var(--bg-main)] rounded-lg"></div>
  </div>
);

const Dashboard = () => {
  const queryClient = useQueryClient();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [activities, setActivities] = useState<ActivityItem[]>([]);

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

  const pushActivity = (type: ActivityItem['type'], message: string) => {
    setActivities(prev => [{ id: Math.random().toString(36).substr(2, 9), type, message, time: new Date() }, ...prev].slice(0, 10));
  };

  useEffect(() => {
    const socket = io(SOCKET_URL);

    socket.on('dishCreated', (dish: Dish) => {
      setDishes(prev => [dish, ...prev]);
      pushActivity('created', `Dish "${dish.dishName}" was created`);
      queryClient.invalidateQueries({ queryKey: ['dishes'] });
    });

    socket.on('dishUpdated', (updatedDish: Dish) => {
      setDishes(prev => prev.map(d => d._id === updatedDish._id ? updatedDish : d));
      pushActivity('updated', `Dish "${updatedDish.dishName}" was updated`);
    });

    socket.on('dishPublished', (updatedDish: Dish) => {
      setDishes(prev => prev.map(d => d._id === updatedDish._id ? updatedDish : d));
      pushActivity('published', `Dish "${updatedDish.dishName}" was published`);
    });

    socket.on('dishUnpublished', (updatedDish: Dish) => {
      setDishes(prev => prev.map(d => d._id === updatedDish._id ? updatedDish : d));
      pushActivity('unpublished', `Dish "${updatedDish.dishName}" was unpublished`);
    });

    socket.on('dishDeleted', (id: string) => {
      setDishes(prev => {
        const dish = prev.find(d => d._id === id);
        if (dish) pushActivity('deleted', `Dish "${dish.dishName}" was deleted`);
        return prev.filter(d => d._id !== id);
      });
      queryClient.invalidateQueries({ queryKey: ['dishes'] });
    });

    return () => { socket.disconnect(); };
  }, [queryClient]);

  const publishedCount = dishes.filter(d => d.isPublished).length;
  const unpublishedCount = dishes.filter(d => !d.isPublished).length;
  const categoriesCount = new Set(dishes.map(d => d.category)).size;

  const pieData = [
    { name: 'Published', value: publishedCount, color: '#10B981' },
    { name: 'Drafts', value: unpublishedCount, color: '#F59E0B' }
  ];

  const barData = useMemo(() => {
    const categoryMap = dishes.reduce((acc, dish) => {
      acc[dish.category] = (acc[dish.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return Object.keys(categoryMap).map(key => ({ name: key, count: categoryMap[key] })).sort((a,b) => b.count - a.count);
  }, [dishes]);

  const lineData = useMemo(() => {
    const timeline = dishes.reduce((acc, dish) => {
      const date = new Date(dish.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return Object.keys(timeline).reverse().map(key => ({ date: key, creations: timeline[key] })).slice(0, 10);
  }, [dishes]);

  const stats = [
    { title: 'Total Dishes', value: dishes.length, icon: Utensils, color: 'bg-blue-500/10 text-blue-500', border: 'border-blue-500/20' },
    { title: 'Published Dishes', value: publishedCount, icon: CheckCircle, color: 'bg-green-500/10 text-green-500', border: 'border-green-500/20' },
    { title: 'Draft Dishes', value: unpublishedCount, icon: XCircle, color: 'bg-orange-500/10 text-orange-500', border: 'border-orange-500/20' },
    { title: 'Total Categories', value: categoriesCount, icon: Grid, color: 'bg-purple-500/10 text-purple-500', border: 'border-purple-500/20' },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card-bg border border-[var(--border-color)] p-3 rounded-lg shadow-xl">
          <p className="text-text-primary text-sm font-semibold mb-1">{label || payload[0].name}</p>
          <p className="text-sm" style={{ color: payload[0].color || payload[0].fill }}>
            {payload[0].name === 'creations' ? 'Dishes Created' : payload[0].name}: <span className="font-bold">{payload[0].value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Dashboard Overview</h1>
          <p className="text-text-secondary mt-1 tracking-wide">Welcome back. Here's what's happening today.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 bg-[var(--bg-main)] border border-[var(--border-color)] px-4 py-2 rounded-lg text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          System Online
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {isLoading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={`p-6 rounded-2xl bg-card-bg border ${stat.border} shadow-sm group hover:-translate-y-1 hover:shadow-lg transition-all`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.color} transition-colors group-hover:bg-opacity-20`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <h3 className="text-text-secondary text-sm font-medium mb-1">{stat.title}</h3>
                <p className="text-3xl font-extrabold text-text-primary tracking-tight">{stat.value}</p>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="lg:col-span-2"><ChartSkeleton /></div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="lg:col-span-2 p-6 rounded-2xl bg-card-bg border border-[var(--border-color)] shadow-sm flex flex-col"
          >
            <div className="mb-6 flex justify-between items-center">
              <h3 className="text-lg font-bold">Dish Creation Timeline</h3>
              <span className="text-xs font-semibold bg-[var(--bg-main)] px-2 py-1 rounded text-text-secondary">Last 10 Days</span>
            </div>
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="date" stroke="var(--text-muted)" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} dy={10} />
                  <YAxis stroke="var(--text-muted)" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} allowDecimals={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--border-color)', strokeWidth: 1, strokeDasharray: '5 5' }} />
                  <Line type="monotone" dataKey="creations" stroke="#E50914" strokeWidth={3} dot={{ r: 4, fill: '#E50914', strokeWidth: 2, stroke: 'var(--bg-card)' }} activeDot={{ r: 6, fill: '#E50914' }} animationDuration={1500} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}

        {isLoading ? (
          <div><ChartSkeleton /></div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="p-6 rounded-2xl bg-card-bg border border-[var(--border-color)] shadow-sm flex flex-col"
          >
            <h3 className="text-lg font-bold mb-2">Inventory Status</h3>
            <div className="flex-1 min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={2} dataKey="value" stroke="none" animationDuration={1000}>
                    {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2">
              {pieData.map(entry => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                  <span className="text-sm font-medium text-text-secondary">{entry.name} ({entry.value})</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-8">
        {isLoading ? (
          <div className="lg:col-span-2"><ChartSkeleton /></div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="lg:col-span-2 p-6 rounded-2xl bg-card-bg border border-[var(--border-color)] shadow-sm flex flex-col"
          >
            <h3 className="text-lg font-bold mb-6">Dishes By Category</h3>
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-muted)" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} dy={10} />
                  <YAxis stroke="var(--text-muted)" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} allowDecimals={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--border-color)', opacity: 0.4 }} />
                  <Bar dataKey="count" fill="var(--accent-secondary)" radius={[6, 6, 0, 0]} animationDuration={1200} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="p-6 rounded-2xl bg-card-bg border border-[var(--border-color)] shadow-sm flex flex-col overflow-hidden max-h-[400px]"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Activity Feed</h3>
            <Activity className="w-5 h-5 text-accent-red" />
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {activities.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-50 py-10">
                <Activity className="w-8 h-8 mb-2" />
                <p className="text-sm">No recent activity detected.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <AnimatePresence>
                  {activities.map((activity) => (
                    <motion.div 
                      key={activity.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex gap-3 items-start p-3 bg-[var(--bg-main)] rounded-xl border border-[var(--border-color)]"
                    >
                      <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                         activity.type === 'created' ? 'bg-blue-500' :
                         activity.type === 'updated' ? 'bg-yellow-500' :
                         activity.type === 'deleted' ? 'bg-red-500' :
                         activity.type === 'published' ? 'bg-green-500' : 'bg-orange-500'
                      }`}></div>
                      <div>
                        <p className="text-sm text-text-primary leading-snug">{activity.message}</p>
                        <span className="text-xs text-text-secondary mt-1 block">{activity.time.toLocaleTimeString()}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
