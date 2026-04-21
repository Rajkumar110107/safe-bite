import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Profile() {
    const [user, setUser] = useState({
        name: 'Alex Rivera',
        email: 'alex.rivera@safebite.ai',
        role: 'Safety Operations Manager',
        avatar: 'AR'
    });

    const activities = [
        { id: 1, action: 'Sensor Calibration', time: '2 hours ago', status: 'Completed' },
        { id: 2, action: 'Hazard Alert Verified', time: '5 hours ago', status: 'Priority' },
        { id: 3, action: 'System Login', time: '8 hours ago', status: 'Success' },
    ];

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-10 max-w-5xl mx-auto space-y-8"
        >
            <div className="flex flex-col md:flex-row items-center gap-10 bg-white shadow-xl shadow-slate-200/50 p-10 rounded-[40px] border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                
                <div className="relative">
                    <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-primary/30">
                        {user.avatar}
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-xl shadow-lg border border-slate-100 flex items-center justify-center text-primary cursor-pointer hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-sm">edit</span>
                    </div>
                </div>

                <div className="flex-1 text-center md:text-left space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-[10px] font-black tracking-widest uppercase mb-2 border border-emerald-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        Active Operator
                    </div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">{user.name}</h2>
                    <p className="text-slate-500 font-medium text-lg">{user.role}</p>
                    <p className="text-slate-400 text-sm">{user.email}</p>
                </div>

                <button className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10 active:scale-95 duration-200 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">settings_account_box</span>
                    Edit Profile
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
                    <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">history</span>
                        Recent Activity Log
                    </h3>
                    <div className="space-y-4">
                        {activities.map(activity => (
                            <div key={activity.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/20 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-slate-400 text-sm">bolt</span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800">{activity.action}</p>
                                        <p className="text-xs text-slate-400">{activity.time}</p>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${activity.status === 'Priority' ? 'bg-orange-100 text-orange-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                    {activity.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-900 p-8 rounded-[32px] text-white space-y-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[80px] group-hover:scale-150 transition-transform duration-700"></div>
                    <h3 className="text-xl font-black relative z-10">Security Health</h3>
                    <div className="space-y-8 relative z-10">
                        <SecurityPoint label="2-Factor Auth" status="Enabled" color="text-primary" />
                        <SecurityPoint label="API Encryption" status="Standard" color="text-primary" />
                        <SecurityPoint label="Vulnerability Scan" status="98%" color="text-primary" />
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function SecurityPoint({ label, status, color }) {
    return (
        <div className="flex justify-between items-center">
            <span className="text-slate-400 font-medium">{label}</span>
            <span className={`font-black ${color} tracking-tighter`}>{status}</span>
        </div>
    );
}
