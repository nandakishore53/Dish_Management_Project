import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Search, ChevronDown, ChevronUp, Book, MessageSquare, Zap, Shield } from 'lucide-react';

const faqs = [
  { q: 'How do I add a new dish?', a: 'Go to the Dishes page and click "Add New Dish" in the top right. Fill in the name, category, price, description, and image URL, then click Save.' },
  { q: 'How does real-time sync work?', a: 'NetDish uses WebSockets (Socket.IO) to push changes to all connected clients instantly. Any create, update, delete, or publish action syncs globally in milliseconds.' },
  { q: 'Can I manage user roles?', a: 'Role-based access control (RBAC) is available on the Enterprise plan. Contact support to upgrade and assign custom roles to team members.' },
  { q: 'How do I publish a dish?', a: 'On the Dishes page, hover over any dish card and click the ⋯ menu, then select "Publish". You can also toggle publish status from the dish detail modal.' },
  { q: 'Is there a mobile app?', a: 'Not yet, but the NetDish web dashboard is fully responsive and works beautifully on any mobile browser.' },
  { q: 'How do I reset my password?', a: 'Click "Forgot password?" on the login page. Enter your email and we\'ll send a reset link within a few minutes.' },
];

const categories = [
  { icon: Zap, label: 'Getting Started', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
  { icon: Book, label: 'Documentation', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  { icon: MessageSquare, label: 'Contact Support', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
  { icon: Shield, label: 'Security', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
];

const HelpCenter = () => {
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const filtered = faqs.filter(f =>
    f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-accent-secondary/20 to-accent-red/10 border border-[var(--border-color)] rounded-2xl p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--bg-card)] opacity-50" />
        <div className="relative z-10">
          <div className="w-16 h-16 bg-accent-red/10 border border-accent-red/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-8 h-8 text-accent-red" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">How can we help?</h1>
          <p className="text-text-secondary max-w-md mx-auto mb-6">Search our knowledge base or browse categories below.</p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search for help..."
              className="w-full bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl py-3 pl-10 pr-4 text-sm outline-none focus:border-accent-secondary transition-all shadow-inner"
            />
          </div>
        </div>
      </motion.div>

      {/* Categories */}
      {!query && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map(({ icon: Icon, label, color, bg }) => (
            <div key={label} className={`flex flex-col items-center gap-3 p-4 rounded-2xl border cursor-pointer hover:scale-105 transition-transform ${bg}`}>
              <Icon className={`w-7 h-7 ${color}`} />
              <span className="text-sm font-semibold text-text-primary text-center">{label}</span>
            </div>
          ))}
        </motion.div>
      )}

      {/* FAQ */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <h2 className="text-xl font-bold mb-4">Frequently Asked Questions</h2>
        <div className="space-y-3">
          <AnimatePresence>
            {filtered.length === 0 ? (
              <div className="text-center py-10 text-text-secondary bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl">
                No results for "<span className="text-text-primary font-medium">{query}</span>"
              </div>
            ) : (
              filtered.map((faq, idx) => (
                <motion.div key={idx} layout
                  className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left cursor-pointer group"
                  >
                    <span className="font-semibold text-sm group-hover:text-accent-secondary transition-colors pr-4">{faq.q}</span>
                    {openIdx === idx
                      ? <ChevronUp className="w-4 h-4 text-text-secondary flex-shrink-0" />
                      : <ChevronDown className="w-4 h-4 text-text-secondary flex-shrink-0" />}
                  </button>
                  <AnimatePresence>
                    {openIdx === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-text-secondary leading-relaxed border-t border-[var(--border-color)] pt-3">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Contact CTA */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div>
          <h3 className="font-bold">Still need help?</h3>
          <p className="text-text-secondary text-sm mt-0.5">Our support team typically responds within 24 hours.</p>
        </div>
        <button className="bg-accent-secondary hover:bg-purple-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all cursor-pointer shadow-[0_0_15px_rgba(109,40,217,0.2)] text-sm whitespace-nowrap">
          Contact Support
        </button>
      </motion.div>
    </div>
  );
};

export default HelpCenter;
