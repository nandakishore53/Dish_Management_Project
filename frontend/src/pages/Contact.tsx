import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send, MapPin, Phone, CheckCircle } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Contact = () => {
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      addToast('Message sent! We\'ll reply within 24 hours.', 'success');
    }, 1200);
  };

  const inputCls = "w-full bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl py-3 px-4 text-text-primary text-sm outline-none focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary/30 transition-all placeholder:text-text-secondary/50";

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Contact Us</h1>
        <p className="text-text-secondary mt-1">Have a question or feedback? We're always here to help.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Info Cards */}
        <div className="space-y-4 lg:col-span-1">
          {[
            { icon: Mail, label: 'Email', value: 'support@netdish.io', color: 'text-accent-red', bg: 'bg-accent-red/10 border-accent-red/20' },
            { icon: Phone, label: 'Phone', value: '+1 (555) 000-1234', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
            { icon: MapPin, label: 'Location', value: 'San Francisco, CA', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <motion.div key={label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 flex items-center gap-4 shadow-sm">
              <div className={`p-3 rounded-xl border ${bg} flex-shrink-0`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">{label}</p>
                <p className="text-sm font-semibold text-text-primary truncate">{value}</p>
              </div>
            </motion.div>
          ))}

          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}
            className="bg-gradient-to-br from-accent-secondary/20 to-accent-red/10 border border-accent-secondary/30 rounded-2xl p-5 shadow-sm">
            <MessageSquare className="w-6 h-6 text-accent-secondary mb-3" />
            <h3 className="font-bold mb-1">Average Response Time</h3>
            <p className="text-text-secondary text-sm">We typically respond to all inquiries within <strong className="text-text-primary">24 hours</strong> on weekdays.</p>
          </motion.div>
        </div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-sm overflow-hidden">
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full py-20 px-6 text-center">
              <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
              <p className="text-text-secondary max-w-sm">Thanks for reaching out. A member of our team will get back to you within 24 hours.</p>
              <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                className="mt-6 text-accent-secondary hover:text-purple-400 font-medium text-sm cursor-pointer transition-colors">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <h2 className="font-bold text-lg">Send us a message</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Full Name</label>
                  <input type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className={inputCls} placeholder="John Doe" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Email Address</label>
                  <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inputCls} placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Subject</label>
                <input type="text" required value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} className={inputCls} placeholder="How can we help?" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Message</label>
                <textarea rows={5} required value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} className={inputCls + ' resize-none'} placeholder="Tell us more about your issue or question..." />
              </div>
              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-accent-red hover:bg-[#b0070f] text-white font-medium py-3 rounded-xl transition-all cursor-pointer shadow-[0_0_20px_rgba(229,9,20,0.3)] disabled:opacity-50 text-sm">
                <Send className="w-4 h-4" />
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
