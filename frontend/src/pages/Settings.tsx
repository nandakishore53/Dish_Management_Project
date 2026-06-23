import { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Bell, Shield, Trash2, ChevronRight, Monitor } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';

const SettingRow = ({ icon: Icon, title, description, children }: { icon: any, title: string, description: string, children: React.ReactNode }) => (
  <div className="flex items-center justify-between py-4 border-b border-[var(--border-color)] last:border-0">
    <div className="flex items-start gap-3 flex-1 min-w-0 pr-4">
      <div className="p-2 rounded-lg bg-[var(--bg-main)] border border-[var(--border-color)] mt-0.5 flex-shrink-0">
        <Icon className="w-4 h-4 text-text-secondary" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-text-primary">{title}</p>
        <p className="text-xs text-text-secondary mt-0.5">{description}</p>
      </div>
    </div>
    <div className="flex-shrink-0">{children}</div>
  </div>
);

const Toggle = ({ enabled, onToggle }: { enabled: boolean, onToggle: () => void }) => (
  <button
    onClick={onToggle}
    className={`relative inline-flex w-11 h-6 rounded-full transition-colors duration-300 cursor-pointer focus:outline-none ${enabled ? 'bg-accent-secondary' : 'bg-[var(--border-color)]'}`}
  >
    <span className={`inline-block w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 m-1 ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
  </button>
);

const Settings = () => {
  const { theme, setTheme } = useTheme();
  const { addToast } = useToast();
  const [notifications, setNotifications] = useState({ email: true, push: false, updates: true });
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      addToast('Settings saved successfully', 'success');
    }, 800);
  };

  const themeOptions: Array<{ value: 'dark' | 'light'; label: string; icon: any }> = [
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'light', label: 'Light', icon: Sun },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Settings</h1>
        <p className="text-text-secondary mt-1">Manage your workspace and account preferences.</p>
      </div>

      {/* Appearance */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--border-color)]">
          <h2 className="font-bold text-lg flex items-center gap-2"><Monitor className="w-5 h-5 text-accent-secondary" /> Appearance</h2>
          <p className="text-text-secondary text-sm">Customize how the interface looks.</p>
        </div>
        <div className="p-6">
          <p className="text-sm font-medium text-text-secondary mb-3">Theme</p>
          <div className="flex gap-3">
            {themeOptions.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setTheme(value)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all border cursor-pointer ${
                  theme === value
                    ? 'bg-accent-secondary/20 border-accent-secondary text-text-primary shadow-[0_0_12px_rgba(109,40,217,0.2)]'
                    : 'bg-[var(--bg-main)] border-[var(--border-color)] text-text-secondary hover:border-text-secondary'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--border-color)]">
          <h2 className="font-bold text-lg flex items-center gap-2"><Bell className="w-5 h-5 text-accent-secondary" /> Notifications</h2>
          <p className="text-text-secondary text-sm">Control how you receive alerts and updates.</p>
        </div>
        <div className="px-6">
          <SettingRow icon={Bell} title="Email Notifications" description="Receive activity summaries and alerts to your inbox.">
            <Toggle enabled={notifications.email} onToggle={() => setNotifications(n => ({ ...n, email: !n.email }))} />
          </SettingRow>
          <SettingRow icon={Bell} title="Push Notifications" description="Real-time browser notifications for critical events.">
            <Toggle enabled={notifications.push} onToggle={() => setNotifications(n => ({ ...n, push: !n.push }))} />
          </SettingRow>
          <SettingRow icon={Bell} title="Product Updates" description="Be notified about new features and improvements.">
            <Toggle enabled={notifications.updates} onToggle={() => setNotifications(n => ({ ...n, updates: !n.updates }))} />
          </SettingRow>
        </div>
      </motion.div>

      {/* Security */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--border-color)]">
          <h2 className="font-bold text-lg flex items-center gap-2"><Shield className="w-5 h-5 text-accent-secondary" /> Security</h2>
          <p className="text-text-secondary text-sm">Manage password and access control.</p>
        </div>
        <div className="px-6">
          {[
            { label: 'Change Password', sub: 'Update your login credentials' },
            { label: 'Two-Factor Authentication', sub: 'Add an extra layer of security' },
            { label: 'Active Sessions', sub: 'Manage where you are logged in' },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between py-4 border-b border-[var(--border-color)] last:border-0 cursor-pointer group">
              <div>
                <p className="text-sm font-semibold text-text-primary group-hover:text-accent-secondary transition-colors">{item.label}</p>
                <p className="text-xs text-text-secondary mt-0.5">{item.sub}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-text-secondary group-hover:text-text-primary transition-colors" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-accent-red/5 border border-accent-red/20 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-accent-red/20">
          <h2 className="font-bold text-lg flex items-center gap-2 text-accent-red"><Trash2 className="w-5 h-5" /> Danger Zone</h2>
          <p className="text-text-secondary text-sm">Irreversible actions that affect your account.</p>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Delete Account</p>
              <p className="text-xs text-text-secondary mt-0.5">This will permanently delete all your data and access.</p>
            </div>
            <button className="px-4 py-2 text-sm font-medium text-accent-red border border-accent-red/30 rounded-lg hover:bg-accent-red/10 transition-colors cursor-pointer">
              Delete
            </button>
          </div>
        </div>
      </motion.div>

      <div className="flex justify-end">
        <button onClick={handleSave} disabled={saving} className="bg-accent-secondary hover:bg-purple-700 text-white px-8 py-2.5 rounded-xl font-medium transition-all cursor-pointer shadow-[0_0_20px_rgba(109,40,217,0.3)] disabled:opacity-50">
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
};

export default Settings;
