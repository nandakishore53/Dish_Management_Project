import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handlePreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      addToast('Passwords do not match', 'error');
      return;
    }
    setShowConfirm(true);
  };

  const handleConfirmReset = async () => {
    setShowConfirm(false);
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      addToast('Password successfully reset. You can now login.', 'success');
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-0 text-text-primary"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 rounded-2xl glass-card z-10 relative shadow-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold mb-2">Set New Password</h1>
          <p className="text-text-secondary text-sm">Please type something you'll remember.</p>
        </div>

        <form onSubmit={handlePreSubmit} className="space-y-6">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary group-focus-within:text-text-primary">
              <Lock className="w-5 h-5" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-10 py-3 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl focus:border-accent-red outline-none text-text-primary transition-all shadow-inner"
              placeholder="New Password"
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-secondary hover:text-text-primary cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary group-focus-within:text-text-primary">
              <Lock className="w-5 h-5" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl focus:border-accent-red outline-none text-text-primary transition-all shadow-inner"
              placeholder="Confirm New Password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent-red hover:bg-[#b0070f] text-white font-medium py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(229,9,20,0.3)] flex justify-center items-center cursor-pointer"
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      </motion.div>

      <ConfirmDialog 
        isOpen={showConfirm}
        title="Reset Password"
        message="Are you sure you want to reset your password? You will be logged out of all other sessions."
        confirmText="Reset Password"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowConfirm(false)}
        isDestructive={false}
      />
    </div>
  );
};

export default ResetPassword;
