import { motion } from 'framer-motion';
import { Zap, Users, Globe, Award } from 'lucide-react';

const stats = [
  { label: 'Dishes Managed', value: '10,000+' },
  { label: 'Active Restaurants', value: '500+' },
  { label: 'Countries', value: '24' },
  { label: 'Uptime', value: '99.9%' },
];

const values = [
  { icon: Zap, title: 'Performance First', desc: 'Built with Vite, React 19, and optimized query caching for instant interactions.' },
  { icon: Users, title: 'Team-Centric', desc: 'Role-based access, real-time collaboration, and shared dashboards out of the box.' },
  { icon: Globe, title: 'Built to Scale', desc: 'Socket.IO and MongoDB Atlas power sub-50ms global data sync across all sessions.' },
  { icon: Award, title: 'Premium UX', desc: 'Framer Motion animations, dark-first design, and WCAG-compliant accessibility baked in.' },
];

const About = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-12">
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="text-center py-14 px-6 bg-gradient-to-br from-accent-red/10 via-[var(--bg-card)] to-accent-secondary/10 border border-[var(--border-color)] rounded-3xl relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,9,20,0.05),transparent_70%)]" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-accent-red/10 border border-accent-red/20 text-accent-red text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            🍽️ About NetDish
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Redefining Admin<br />
            <span className="text-accent-red">Experiences</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-xl mx-auto leading-relaxed">
            NetDish started with one belief: backend management shouldn't look like backend management. 
            We blend the power of modern React with the aesthetics of consumer-grade products.
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map(({ label, value }) => (
          <div key={label} className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 text-center shadow-sm">
            <p className="text-3xl font-extrabold text-text-primary">{value}</p>
            <p className="text-sm text-text-secondary mt-1">{label}</p>
          </div>
        ))}
      </motion.div>

      {/* Values */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <h2 className="text-2xl font-bold mb-6">Our Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm hover:border-accent-secondary/40 transition-colors group">
              <div className="w-10 h-10 bg-accent-secondary/10 border border-accent-secondary/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent-secondary/20 transition-colors">
                <Icon className="w-5 h-5 text-accent-secondary" />
              </div>
              <h3 className="font-bold mb-1.5">{title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Tech Stack */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm">
        <h2 className="font-bold text-lg mb-4">Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {['React 19', 'TypeScript', 'Vite', 'TailwindCSS v4', 'Framer Motion', 'Socket.IO', 'Recharts', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT Auth'].map(tech => (
            <span key={tech} className="text-xs font-semibold px-3 py-1.5 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-full text-text-secondary">
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default About;
