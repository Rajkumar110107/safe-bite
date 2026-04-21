import React, { useState, useEffect } from 'react';
import Dashboard from '../components/Dashboard';
import Sensors from '../components/Sensors';
import History from '../components/History';
import Alerts from '../components/Alerts';
import About from '../components/About';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

import { Routes, Route, Navigate } from 'react-router-dom';
import AIInsights from '../components/AIInsights';
import Settings from '../components/Settings';
import Profile from '../components/Profile';

export default function Home() {
    const [history, setHistory] = useState([]);
    const [currentData, setCurrentData] = useState(null);
    const [isPredicting, setIsPredicting] = useState(false);

    // Dynamic Backend URL from Vite Env
    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

    useEffect(() => {
        const interval = setInterval(async () => {
            try {
                const response = await fetch(`${BACKEND_URL}/latest`);
                if (response.ok) {
                    const data = await response.json();
                    
                    if (data && data.deviceStatus === "disconnected") {
                        setCurrentData({ status: "Device not connected", deviceStatus: "disconnected" });
                        return;
                    }

                    if (data && (data.deviceStatus === "connected" || data.deviceStatus === "simulation")) {
                        if (!data.sensorData && data.deviceStatus === "connected") {
                            setCurrentData(null); // Show waiting overlay
                        } else {
                            setCurrentData(data);
                        }
                    }
                } else {
                    setCurrentData({ status: "Backend unreachable", deviceStatus: "disconnected" });
                }
            } catch (err) {
                setCurrentData({ status: "Server error", deviceStatus: "disconnected" });
            }
        }, 1500);
        return () => clearInterval(interval);
    }, [BACKEND_URL]);

    const handleCalculate = async (foodType, gasValue, presence, days) => {
        setIsPredicting(true);
        try {
            const response = await fetch(`${BACKEND_URL}/predict`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    gas_value: Number(gasValue),
                    presence: Number(presence),
                    storageDays: Number(days)
                })
            });
            const data = await response.json();
            if (!response.ok || data.error) throw new Error(data.error || "Prediction failed");

            const newData = {
                id: Date.now(),
                date: new Date().toLocaleString(),
                foodType,
                status: data.status,
                riskScore: data.riskScore,
                prediction: data,
                sensorData: { gas_value: Number(gasValue), presence: Number(presence), storageDays: Number(days) }
            };
            setCurrentData(newData);
            setHistory([newData, ...history]);
        } catch (error) {
            console.error('Error fetching prediction:', error);
        } finally {
            setIsPredicting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] text-on-surface font-body">
            <Sidebar />
            <Topbar />
            <main className="ml-64 pt-16 min-h-screen">
                <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard data={currentData} />} />
                    <Route path="/sensors" element={<Sensors onCalculate={handleCalculate} isPredicting={isPredicting} sensorData={currentData?.sensorData} />} />
                    <Route path="/history" element={<History history={history} />} />
                    <Route path="/alerts" element={<Alerts history={history} />} />
                    <Route path="/ai-insights" element={<AIInsights />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/about" element={<About />} />
                </Routes>
            </main>
        </div>
    );
}
