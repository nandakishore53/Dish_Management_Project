import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Mail, User, Briefcase, Lock, Eye, EyeOff, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Profile = () => {
  const { admin } = useAuth();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ name: 'Admin User', email: admin?.email || '', job: 'Head of Administration' });
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });

  const handleProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); addToast('Profile updated successfully', 'success'); }, 900);
  };

  const handlePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) { addToast('Passwords do not match', 'error'); return; }
    if (pwForm.next.length < 8) { addToast('Password must be at least 8 characters', 'error'); return; }
    setPwLoading(true);
    setTimeout(() => {
      setPwLoading(false);
      setPwForm({ current: '', next: '', confirm: '' });
      addToast('Password changed successfully', 'success');
    }, 900);
  };

  const inputCls = "w-full bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl py-2.5 px-4 text-text-primary outline-none focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary/40 transition-all text-sm";

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Profile</h1>
        <p className="text-text-secondary mt-1">Manage your personal information and password.</p>
      </div>

      {/* Avatar Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 flex items-center gap-6 shadow-sm">
        <div className="relative flex-shrink-0">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=E50914&color=fff&size=100&bold=true`}
            alt="Avatar"
            className="w-24 h-24 rounded-full border-4 border-accent-red/30 shadow-xl shadow-accent-red/10"
          />
          <button className="absolute -bottom-1 -right-1 p-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-full shadow-lg hover:bg-[var(--bg-main)] transition-colors cursor-pointer">
            <Camera className="w-3.5 h-3.5 text-text-secondary" />
          </button>
        </div>
        <div>
          <h2 className="text-xl font-bold">{form.name}</h2>
          <p className="text-text-secondary text-sm">{form.email}</p>
          <span className="inline-block mt-2 text-xs font-semibold px-2.5 py-1 rounded-full bg-accent-red/10 text-accent-red border border-accent-red/20">
            Administrator
          </span>
        </div>
      </motion.div>

      {/* Profile Form */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--border-color)]">
          <h2 className="font-bold text-lg flex items-center gap-2"><User className="w-5 h-5 text-accent-secondary" /> Personal Information</h2>
        </div>
        <form onSubmit={handleProfile} className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> Full Name
              </label>
              <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className={inputCls} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> Email Address
              </label>
              <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inputCls} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" /> Job Title
              </label>
              <input type="text" value={form.job} onChange={e => setForm(f => ({ ...f, job: e.target.value }))} className={inputCls} />
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <button type="submit" disabled={loading}
              className="flex items-center gap-2 bg-accent-red hover:bg-[#b0070f] text-white px-6 py-2.5 rounded-xl font-medium transition-all cursor-pointer shadow-[0_0_15px_rgba(229,9,20,0.2)] disabled:opacity-50 text-sm">
              <Save className="w-4 h-4" />
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </motion.div>

      {/* Change Password */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--border-color)]">
          <h2 className="font-bold text-lg flex items-center gap-2"><Lock className="w-5 h-5 text-accent-secondary" /> Change Password</h2>
          <p className="text-text-secondary text-sm">Choose a strong password (min. 8 characters).</p>
        </div>
        <form onSubmit={handlePassword} className="p-6 space-y-4">
          {[
            { label: 'Current Password', key: 'current' as const },
            { label: 'New Password', key: 'next' as const },
            { label: 'Confirm New Password', key: 'confirm' as const },
          ].map(({ label, key }) => (
            <div key={key} className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">{label}</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={pwForm[key]}
                  onChange={e => setPwForm(f => ({ ...f, [key]: e.target.value }))}
                  className={inputCls + ' pr-10'}
                  placeholder="••••••••"
                  required
                />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary cursor-pointer">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}
          <div className="flex justify-end pt-2">
            <button type="submit" disabled={pwLoading}
              className="flex items-center gap-2 bg-accent-secondary hover:bg-purple-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all cursor-pointer shadow-[0_0_15px_rgba(109,40,217,0.2)] disabled:opacity-50 text-sm">
              <Lock className="w-4 h-4" />
              {pwLoading ? 'Updating...' : 'Update Password'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Profile;
