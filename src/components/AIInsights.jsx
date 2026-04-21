import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, Cell } from 'recharts';

export default function AIInsights() {
    // Simulated Time-Series Telemetry
    const trendData = [
        { time: '10:00', co2: 420 }, { time: '11:00', co2: 450 }, { time: '12:00', co2: 380 },
        { time: '13:00', co2: 890 }, { time: '14:00', co2: 1100 }, { time: '15:00', co2: 950 },
        { time: '16:00', co2: 1300 }, { time: '17:00', co2: 1200 }, { time: '18:00', co2: 1250 }
    ];

    const distributionData = [
        { name: 'CO2', value: 45, color: '#006c4b' },
        { name: 'NH3', value: 15, color: '#f59e0b' },
        { name: 'CH4', value: 30, color: '#3b82f6' },
        { name: 'H2S', value: 10, color: '#ef4444' }
    ];

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-10 max-w-7xl mx-auto space-y-10"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none mb-4">
                        Neural <span className="text-primary italic">Analytics</span>
                    </h2>
                    <p className="text-slate-500 font-medium text-lg">AI-driven predictive modeling of gaseous spoilage markers.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-6 py-2 bg-white border border-slate-200 rounded-xl font-bold text-sm text-slate-700 shadow-sm hover:bg-slate-50 transition-colors flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">download</span>
                        Export Dataset
                    </button>
                    <button className="px-6 py-2 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">neurology</span>
                        Recalibrate Neural Core
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8">
                
                {/* Gas Trend Area Chart */}
                <div className="col-span-12 lg:col-span-8 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col h-[400px]">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-black text-slate-800 tracking-tight">COM24 Concentration Trends</h3>
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-lg">Realtime Stream</span>
                    </div>
                    <div className="flex-1 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <defs>
                                    <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#006c4b" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#006c4b" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} dy={10} />
                                <YAxis hide />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '12px' }}
                                    itemStyle={{ fontWeight: 800, color: '#006c4b' }}
                                />
                                <Area type="monotone" dataKey="co2" stroke="#006c4b" strokeWidth={3} fillOpacity={1} fill="url(#colorCo2)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Anomaly Detection UI */}
                <div className="col-span-12 lg:col-span-4 bg-slate-900 p-8 rounded-[40px] text-white flex flex-col relative overflow-hidden group">
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-[60px] group-hover:scale-125 transition-transform duration-700"></div>
                    <h3 className="text-xl font-black mb-8 relative z-10">AI Insights Loop</h3>
                    <div className="space-y-6 relative z-10">
                        <InsightCard 
                            title="Methane Spike" 
                            desc="Detected 12% deviation from baseline. Potential fermentation starting." 
                            status="Warning" 
                        />
                        <InsightCard 
                            title="Stability Index" 
                            desc="Overall sensor array reading high consistency for 48 hours." 
                            status="Healthy" 
                        />
                        <InsightCard 
                            title="Prediction Confidence" 
                            desc="AI remains 94.2% confident in the current 'Fresh' status." 
                            status="Healthy" 
                        />
                    </div>
                </div>

                {/* Gas Distribution Bar Chart */}
                <div className="col-span-12 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-black text-slate-800 tracking-tight mb-8">Component Concentration Mapping</h3>
                    <div className="h-[200px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={distributionData} layout="vertical" margin={{ left: 40, right: 40 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontWeight: 800}} />
                                <Tooltip cursor={{fill: 'transparent'}} />
                                <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={20}>
                                    {distributionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>
        </motion.div>
    );
}

function InsightCard({ title, desc, status }) {
    return (
        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-white/10 transition-colors">
            <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-sm tracking-tight">{title}</span>
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${status === 'Warning' ? 'bg-orange-500/20 text-orange-400' : 'bg-primary/20 text-primary'}`}>
                    {status}
                </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-medium">{desc}</p>
        </div>
    );
}
