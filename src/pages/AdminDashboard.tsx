import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Clock, AlertTriangle, Activity, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

// Initial Mock data for chart
const initialChartData = Array.from({ length: 15 }).map((_, i) => ({
    time: `${10 + i}:00`,
    predicted: Math.floor(Math.random() * 4000) + 8000,
    actual: Math.floor(Math.random() * 4000) + 8000,
}));

export default function AdminDashboard() {
    const [isSurge, setIsSurge] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [chartData, setChartData] = useState(initialChartData);

    // Dynamic Stats
    const [stats, setStats] = useState({
        footfall: 12450,
        density: 85,
        waitTime: 12,
        alerts: 3,
    });

    // Mock Data Engine: Fluctuate numbers
    useEffect(() => {
        const interval = setInterval(() => {
            if (!isSurge) {
                setStats(prev => ({
                    footfall: prev.footfall + Math.floor(Math.random() * 50) - 10,
                    density: Math.min(100, Math.max(0, prev.density + Math.floor(Math.random() * 5) - 2)),
                    waitTime: Math.max(0, prev.waitTime + Math.floor(Math.random() * 3) - 1),
                    alerts: prev.density > 90 ? prev.alerts + 1 : prev.alerts,
                }));

                // Push new chart data
                setChartData(prev => {
                    const newData = [...prev.slice(1)];
                    const lastTime = parseInt(newData[newData.length - 1].time) || 24;
                    newData.push({
                        time: `${(lastTime + 1) % 24}:00`,
                        predicted: Math.floor(Math.random() * 4000) + 8000,
                        actual: Math.floor(Math.random() * 4000) + 8000,
                    });
                    return newData;
                });
            }
        }, 3000);
        return () => clearInterval(interval);
    }, [isSurge]);

    const handleSurge = () => {
        setIsSurge(true);
        setStats({
            footfall: 18900,
            density: 98,
            waitTime: 35,
            alerts: 12,
        });

        // Auto reset surge after 10 seconds for demo loop
        setTimeout(() => {
            setIsSurge(false);
        }, 10000);
    };

    const handleDeploy = () => {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const statCards = [
        { label: 'Total Footfall', value: stats.footfall.toLocaleString(), icon: Users, color: 'text-blue-400' },
        { label: 'Platform 1 Density', value: `${stats.density}% (${stats.density > 90 || isSurge ? 'Critical' : 'High'})`, icon: Activity, color: isSurge || stats.density > 90 ? 'text-brand-critical' : 'text-brand-warning' },
        { label: 'Avg. Wait Time', value: `${stats.waitTime} mins`, icon: Clock, color: 'text-gray-300' },
        { label: 'Active Alerts', value: stats.alerts, icon: AlertTriangle, color: isSurge ? 'text-brand-critical' : 'text-brand-warning' },
    ];

        return (
        <div className={`min-h-screen p-4 md:p-8 transition-colors duration-1000 ${isSurge ? 'bg-red-950/20' : 'bg-brand-bg'}`}>

            {/* Red Flash Overlay for Surge */}
            <AnimatePresence>
                {isSurge && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.2, 0] }}
                        transition={{ duration: 1, repeat: 3 }}
                        className="fixed inset-0 bg-red-500 pointer-events-none z-50"
                    />
                )}
            </AnimatePresence>

            <div className="max-w-7xl mx-auto space-y-6">

                {/* Header & Actions */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            Central Command - Dadar Station
                        </h1>
                        <p className="text-gray-400 mt-1">Live Surveillance & Prediction Terminal</p>
                    </div>

                    <div className="flex items-center space-x-3">
                        <button
                            onClick={handleSurge}
                            className={`px-4 py-2 font-bold rounded-lg transition-all ${isSurge ? 'bg-brand-critical text-white opacity-50 cursor-not-allowed' : 'bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500 hover:text-white'}`}
                            disabled={isSurge}
                        >
                            Simulate Surge
                        </button>
                        <button
                            onClick={handleDeploy}
                            className="px-4 py-2 font-bold bg-brand-safe text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
                        >
                            <ShieldAlert className="w-5 h-5" />
                            <span>Deploy Security</span>
                        </button>
                    </div>
                </div>

                {/* Surge Alert Banner */}
                <AnimatePresence>
                    {isSurge && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -20, height: 0 }}
                            className="bg-brand-critical/20 border border-brand-critical text-brand-critical p-4 rounded-xl flex items-center space-x-3"
                        >
                            <AlertTriangle className="w-6 h-6 animate-pulse" />
                            <div className="font-bold flex-1">
                                CROWD SURGE DETECTED: Platform 1 density exceeded 95%. Immediate action required.
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Top Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {statCards.map((stat, idx) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={idx}
                                layout
                                className={`p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md relative overflow-hidden ${isSurge && idx === 1 ? 'animate-pulse bg-red-500/10 border-red-500/50' : ''}`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-gray-400 text-sm font-medium">{stat.label}</span>
                                    <Icon className={`w-5 h-5 ${stat.color}`} />
                                </div>
                                <div className="text-2xl font-bold font-mono tracking-tight text-white transition-all">
                                    {stat.value}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Main Grid: Chart & CCTV */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Chart Area */}
                    <div className="lg:col-span-2 bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-md">
                        <h3 className="text-lg font-semibold mb-4 text-gray-300">Predicted vs Actual Density</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                    <XAxis dataKey="time" stroke="#888" fontSize={12} tickMargin={10} />
                                    <YAxis stroke="#888" fontSize={12} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Line type="monotone" dataKey="predicted" stroke="#a855f7" strokeWidth={2} dot={false} name="AI Predicted" />
                                    <Line type="monotone" dataKey="actual" stroke={isSurge ? '#ef4444' : '#3b82f6'} strokeWidth={3} dot={false} name="Actual Count" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* CCTV Grid Area */}
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-md">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-300">Live CCTV YOLO Feeds</h3>
                            <span className="flex h-3 w-3 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-critical opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 h-[300px]">
                            {[1, 2, 3, 4].map((cam) => (
                                <div key={cam} className="relative bg-[#0d0d0d] rounded-lg border border-white/5 overflow-hidden group">
                                    {/* Subtle noise pattern for mock camera */}
                                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '10px 10px' }} />

                                    {/* Camera Label */}
                                    <div className="absolute top-2 left-2 bg-black/80 px-1.5 py-0.5 rounded text-[10px] font-mono text-white/70 z-10">
                                        CAM_0{cam}
                                    </div>

                                    {/* YOLO Bounding Boxes Animation */}
                                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                                        <motion.rect
                                            x={cam === 1 ? 20 : cam === 2 ? 40 : 10}
                                            y={cam === 1 ? 30 : cam === 2 ? 20 : 50}
                                            width={cam === 1 ? 30 : 25}
                                            height={cam === 1 ? 40 : 35}
                                            fill="none"
                                            stroke={isSurge ? '#ef4444' : '#22c55e'} // Green -> Red on surge
                                            strokeWidth="2"
                                            initial={{ pathLength: 0, opacity: 0 }}
                                            animate={{ pathLength: 1, opacity: 1, x: isSurge ? [0, 5, -5, 0] : 0 }}
                                            transition={{
                                                pathLength: { duration: 1, ease: "linear", repeat: Infinity, repeatType: 'loop' },
                                                x: { duration: 0.5, repeat: Infinity }
                                            }}
                                        />
                                        <motion.text
                                            x={cam === 1 ? 20 : cam === 2 ? 40 : 10}
                                            y={cam === 1 ? 26 : cam === 2 ? 16 : 46}
                                            fill={isSurge ? '#ef4444' : '#22c55e'}
                                            fontSize="6"
                                            fontFamily="monospace"
                                            opacity={0.8}
                                        >
                                            {isSurge ? 'danger 99%' : 'person 92%'}
                                        </motion.text>
                                    </svg>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Toast Notification */}
            <AnimatePresence>
                {showToast && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        className="fixed bottom-8 right-8 bg-brand-safe text-white px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-3 z-50 border border-blue-400"
                    >
                        <CheckCircle2 className="w-6 h-6" />
                        <span className="font-bold">Team Dispatched to Platform 1</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
