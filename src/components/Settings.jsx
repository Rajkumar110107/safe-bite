import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Settings() {
    const [config, setConfig] = useState({
        comPort: 'COM24',
        baudRate: '9600',
        enableAlerts: true,
        autoRefresh: true,
        thresholds: {
            co2: 1200,
            nh3: 25,
            ch4: 100,
            h2s: 10
        }
    });

    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 1500); // Simulate save toast
    };

    return (
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-10 max-w-6xl mx-auto grid grid-cols-12 gap-10"
        >
            <div className="col-span-12 lg:col-span-4 space-y-4">
                <h2 className="text-4xl font-black text-slate-900 tracking-tighter">System <span className="text-primary italic">Controls</span></h2>
                <p className="text-slate-500 leading-relaxed font-medium">Fine-tune the neural sensor sensitivity and communication protocols for COM24.</p>
                <div className="pt-4">
                    <button 
                        onClick={handleSave}
                        disabled={isSaving}
                        className="w-full bg-primary text-white py-4 rounded-2xl font-black shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-2 outline-none"
                    >
                        {isSaving ? (
                            <span className="material-symbols-outlined animate-spin">sync</span>
                        ) : (
                            <span className="material-symbols-outlined">save_as</span>
                        )}
                        {isSaving ? 'Synchronizing...' : 'Write Configuration'}
                    </button>
                    {isSaving && (
                        <p className="text-center text-[10px] font-black uppercase tracking-widest text-primary mt-4 animate-pulse">Changes committed to local flash memory</p>
                    )}
                </div>
            </div>

            <div className="col-span-12 lg:col-span-8 space-y-8">
                {/* Hardware Matrix Config */}
                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex flex-col gap-8">
                    <div className="flex items-center gap-2 font-black text-slate-800 uppercase tracking-widest text-xs">
                        <span className="material-symbols-outlined text-primary">hub</span>
                        Hardware Interface
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <SettingItem label="Active Serial Port">
                            <select value={config.comPort} onChange={(e) => setConfig({...config, comPort: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl p-3 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20">
                                <option value="COM24">COM24 (Active)</option>
                                <option value="COM1">COM1</option>
                                <option value="COM3">COM3</option>
                                <option value="USB-SERIAL">USB-SERIAL-A</option>
                            </select>
                        </SettingItem>
                        <SettingItem label="Baud Rate (bps)">
                            <select value={config.baudRate} className="w-full bg-slate-50 border-none rounded-xl p-3 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20">
                                <option value="9600">9600</option>
                                <option value="115200">115200</option>
                            </select>
                        </SettingItem>
                    </div>
                </div>

                {/* Alarm Thresholds Slider Array */}
                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex flex-col gap-8">
                    <div className="flex items-center gap-2 font-black text-slate-800 uppercase tracking-widest text-xs">
                        <span className="material-symbols-outlined text-primary">notification_important</span>
                        Neural Trigger Thresholds
                    </div>
                    <div className="space-y-10">
                        <ThresholdSlider 
                            label="CO2 (Carbon Dioxide)" 
                            unit="PPM" 
                            min="400" 
                            max="5000" 
                            value={config.thresholds.co2} 
                            onChange={(val) => setConfig({...config, thresholds: {...config.thresholds, co2: val}})}
                        />
                        <ThresholdSlider 
                            label="NH3 (Ammonia)" 
                            unit="PPM" 
                            min="0" 
                            max="100" 
                            value={config.thresholds.nh3} 
                            onChange={(val) => setConfig({...config, thresholds: {...config.thresholds, nh3: val}})}
                        />
                    </div>
                </div>

                {/* Status Toggles */}
                <div className="bg-slate-900 p-8 rounded-[32px] flex items-center justify-between">
                    <div className="flex gap-10">
                        <ToggleItem label="Global Alerts" active={config.enableAlerts} onToggle={() => setConfig({...config, enableAlerts: !config.enableAlerts})} />
                        <ToggleItem label="Real-Time Polling" active={config.autoRefresh} onToggle={() => setConfig({...config, autoRefresh: !config.autoRefresh})} />
                    </div>
                    <div className="hidden md:flex flex-col items-end">
                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Internal Health</span>
                        <span className="text-white/60 font-mono text-xs uppercase tracking-tighter">System Load: 0.12%</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function SettingItem({ label, children }) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
            {children}
        </div>
    );
}

function ThresholdSlider({ label, unit, value, min, max, onChange }) {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-end">
                <p className="text-sm font-bold text-slate-800">{label}</p>
                <p className="text-lg font-black text-primary font-mono tracking-tighter">{value} <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{unit}</span></p>
            </div>
            <input 
                type="range" min={min} max={max} value={value} 
                onChange={(e) => onChange(e.target.value)}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
            />
        </div>
    );
}

function ToggleItem({ label, active, onToggle }) {
    return (
        <div onClick={onToggle} className="flex items-center gap-3 cursor-pointer group">
            <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 relative ${active ? 'bg-primary' : 'bg-slate-700'}`}>
                <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-300 ${active ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </div>
            <span className={`text-[11px] font-black uppercase tracking-widest transition-colors ${active ? 'text-white' : 'text-slate-500'}`}>{label}</span>
        </div>
    );
}
