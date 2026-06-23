import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCircle, AlertCircle, Info, X } from 'lucide-react';

type NotifType = 'success' | 'warning' | 'info' | 'error';

interface Notification {
  id: number;
  type: NotifType;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const iconMap: Record<NotifType, React.ReactNode> = {
  success: <CheckCircle className="w-5 h-5 text-green-400" />,
  warning: <AlertCircle className="w-5 h-5 text-yellow-400" />,
  info: <Info className="w-5 h-5 text-blue-400" />,
  error: <AlertCircle className="w-5 h-5 text-red-400" />,
};

const colorMap: Record<NotifType, string> = {
  success: 'bg-green-500/5 border-green-500/20',
  warning: 'bg-yellow-500/5 border-yellow-500/20',
  info: 'bg-blue-500/5 border-blue-500/20',
  error: 'bg-red-500/5 border-red-500/20',
};

const initialNotifs: Notification[] = [
  { id: 1, type: 'success', title: 'Dish Published', body: 'Spicy Margherita has been published to the menu.', time: '2 minutes ago', read: false },
  { id: 2, type: 'warning', title: 'Low Stock Alert', body: 'Carbonara dish ingredients are running low. Consider restocking.', time: '18 minutes ago', read: false },
  { id: 3, type: 'info', title: 'System Update', body: 'NetDish dashboard updated to v2.4.1 with improved analytics.', time: '1 hour ago', read: false },
  { id: 4, type: 'success', title: 'New Order', body: '14 new orders received since 9:00 AM. View the order log for details.', time: '3 hours ago', read: true },
  { id: 5, type: 'error', title: 'Sync Failed', body: 'Real-time sync briefly disconnected. Connection restored automatically.', time: '5 hours ago', read: true },
  { id: 6, type: 'info', title: 'Dish Duplicated', body: 'Butter Chicken was duplicated successfully. Edit the copy or publish.', time: 'Yesterday', read: true },
];

const Notifications = () => {
  const [notifs, setNotifs] = useState(initialNotifs);
  const [activeFilter, setActiveFilter] = useState<'all' | 'unread'>('all');

  const markAllRead = () => setNotifs(n => n.map(item => ({ ...item, read: true })));
  const dismiss = (id: number) => setNotifs(n => n.filter(item => item.id !== id));
  const markRead = (id: number) => setNotifs(n => n.map(item => item.id === id ? { ...item, read: true } : item));

  const unreadCount = notifs.filter(n => !n.read).length;
  const filtered = activeFilter === 'unread' ? notifs.filter(n => !n.read) : notifs;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="flex flex-wrap gap-4 justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Notifications</h1>
          <p className="text-text-secondary mt-1">
            {unreadCount > 0 ? <span className="text-accent-red font-medium">{unreadCount} unread</span> : 'All caught up!'} · {notifs.length} total
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-1 gap-1">
            {(['all', 'unread'] as const).map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all cursor-pointer capitalize ${activeFilter === f ? 'bg-accent-secondary text-white shadow' : 'text-text-secondary hover:text-text-primary'}`}
              >
                {f}
              </button>
            ))}
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-sm font-medium text-accent-secondary hover:text-purple-400 cursor-pointer whitespace-nowrap transition-colors">
              Mark all read
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl">
            <div className="w-16 h-16 bg-[var(--bg-main)] rounded-full flex items-center justify-center mb-4 border border-[var(--border-color)]">
              <Bell className="w-7 h-7 text-text-secondary" />
            </div>
            <h3 className="text-xl font-bold mb-1">You're all caught up</h3>
            <p className="text-text-secondary text-sm">No notifications right now.</p>
          </motion.div>
        ) : (
          <motion.div layout className="space-y-3">
            {filtered.map(notif => (
              <motion.div key={notif.id} layout
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 40 }}
                onClick={() => markRead(notif.id)}
                className={`relative flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all hover:scale-[1.005] ${colorMap[notif.type]} ${!notif.read ? '' : 'opacity-70'}`}
              >
                {!notif.read && <span className="absolute top-4 right-10 w-2 h-2 rounded-full bg-accent-red" />}
                <div className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] mt-0.5 flex-shrink-0">
                  {iconMap[notif.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h4 className="font-semibold text-sm text-text-primary">{notif.title}</h4>
                    <span className="text-xs text-text-secondary flex-shrink-0">{notif.time}</span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1">{notif.body}</p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); dismiss(notif.id); }}
                  className="p-1 rounded-lg text-text-secondary hover:text-text-primary hover:bg-[var(--bg-main)] transition-colors cursor-pointer flex-shrink-0">
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Notifications;
