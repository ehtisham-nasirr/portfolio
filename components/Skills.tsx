import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { SKILLS_DATA } from '../constants';
import { motion } from 'framer-motion';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-3 border border-neon-green/30 rounded-lg bg-black/80">
        <p className="text-neon-green font-bold">{label}</p>
        <p className="text-white">Proficiency: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden scroll-mt-32">
        {/* Background Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-green/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              Technical <span className="text-neon-green">Arsenal</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Equipped with a comprehensive suite of tools for offensive security, 
              full-stack engineering, and artificial intelligence integration. 
              My stack is built for performance, security, and scalability.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 glass-panel rounded-lg border-l-4 border-neon-green bg-black/40">
                <h4 className="text-white font-bold text-xl">25+</h4>
                <p className="text-sm text-gray-500">Secure Deployments</p>
              </div>
              <div className="p-4 glass-panel rounded-lg border-l-4 border-neon-emerald bg-black/40">
                <h4 className="text-white font-bold text-xl">100%</h4>
                <p className="text-sm text-gray-500">Uptime & Integrity</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            className="h-[400px] w-full glass-panel rounded-2xl p-4 border border-white/5 shadow-[0_0_30px_rgba(0,255,65,0.05)] bg-black/20"
          >
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={SKILLS_DATA}>
                <PolarGrid stroke="#064e3b" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#4ade80', fontSize: 12, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Skills"
                  dataKey="A"
                  stroke="#00ff41"
                  strokeWidth={3}
                  fill="#00ff41"
                  fillOpacity={0.2}
                />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;