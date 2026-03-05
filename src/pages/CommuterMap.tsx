import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, TrainTrack, Coffee, Shield, CheckCircle, Ticket } from 'lucide-react';

const mockRoutes = [
    {
        id: 'fastest',
        title: 'Fastest',
        transport: 'Train 9:05 PM',
        duration: '15 mins',
        crowdLabel: 'High Crowd',
        crowdStatus: 'critical',
        icon: TrainTrack,
    },
    {
        id: 'comfort',
        title: 'Comfort',
        transport: 'Train 9:15 PM',
        duration: '25 mins',
        crowdLabel: 'Seats Available',
        crowdStatus: 'safe',
        bonus: '+ 20% Off Starbucks',
        icon: Coffee,
    },
    {
        id: 'safe',
        title: 'Safe Mode',
        transport: 'Bus 101',
        duration: '35 mins',
        crowdLabel: 'Security Active',
        crowdStatus: 'safe',
        bonus: 'Well-lit Route',
        icon: Shield,
    },
];

export default function CommuterMap() {
    const [selectedRoute, setSelectedRoute] = useState<string>('comfort');
    const [showCoupon, setShowCoupon] = useState(false);
    const [zones, setZones] = useState([
        { id: 'A', name: 'Platform 1', color: 'bg-brand-critical', x: '30%', y: '40%' },
        { id: 'B', name: 'North Exit', color: 'bg-brand-warning', x: '70%', y: '30%' },
        { id: 'C', name: 'South Gate', color: 'bg-brand-safe', x: '50%', y: '70%' },
    ]);

    // Mock Data Engine for randomizing zone colors every 3-5s
    useEffect(() => {
        const colors = ['bg-brand-safe', 'bg-brand-warning', 'bg-brand-critical'];

        const intervalId = setInterval(() => {
            setZones((prevZones) =>
                prevZones.map((zone) => ({
                    ...zone,
                    color: colors[Math.floor(Math.random() * colors.length)],
                }))
            );
        }, 4000); // changes every 4 seconds

        return () => clearInterval(intervalId);
    }, []);

    const handleRouteSelect = (id: string) => {
        setSelectedRoute(id);
        if (id === 'comfort') {
            setShowCoupon(true);
        }
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row overflow-hidden bg-brand-bg text-white">
            {/* Sidebar Controls */}
            <div className="w-full md:w-96 flex-shrink-0 border-r border-white/10 bg-[#121212]/90 backdrop-blur-xl flex flex-col z-10 p-6">
                <h2 className="text-2xl font-bold mb-6">Commuter Map</h2>

                {/* Search Input */}
                <div className="relative mb-8">
                    <Search className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Where are you going?"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-safe transition-all"
                    />
                </div>

                {/* Route Options */}
                <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Suggested Routes
                    </h3>

                    {mockRoutes.map((route) => {
                        const isSelected = selectedRoute === route.id;
                        const Icon = route.icon;

                        return (
                            <motion.div
                                key={route.id}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleRouteSelect(route.id)}
                                className={`relative cursor-pointer p-4 rounded-xl border transition-all ${isSelected
                                        ? 'bg-brand-safe/10 border-brand-safe/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                                    }`}
                            >
                                {/* Active Indicator */}
                                {isSelected && (
                                    <div className="absolute top-4 right-4 text-brand-safe">
                                        <CheckCircle className="w-5 h-5" />
                                    </div>
                                )}

                                <div className="flex items-start space-x-3">
                                    <div className={`mt-1 p-2 rounded-lg bg-white/5`}>
                                        <Icon className="w-5 h-5 text-gray-300" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-2">
                                            <span className="font-semibold text-lg">{route.title}</span>
                                            <span className="text-xs px-2 py-0.5 rounded border border-white/20 text-gray-300 bg-white/5">
                                                {route.duration}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-400 mt-1">{route.transport}</p>

                                        <div className="mt-3 flex flex-col space-y-1.5 ">
                                            <div className="flex items-center space-x-1.5">
                                                <span className={`w-2 h-2 rounded-full ${route.crowdStatus === 'critical' ? 'bg-brand-critical' : 'bg-brand-safe'}`} />
                                                <span className="text-xs text-gray-300">{route.crowdLabel}</span>
                                            </div>

                                            {route.bonus && (
                                                <div className="flex items-center space-x-1.5 mt-1">
                                                    <Ticket className="w-3.5 h-3.5 text-purple-400" />
                                                    <span className="text-xs text-purple-400 font-medium">{route.bonus}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Map Visualization Area */}
            <div className="flex-1 relative bg-[#0a0f1c] hidden md:block overflow-hidden">
                {/* Abstract Map Grid Background */}
                <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }} />

                {/* Central Terminal Mock Vector */}
                <div className="absolute top-[20%] left-[20%] right-[20%] bottom-[20%] border-2 border-white/10 rounded-3xl bg-white/5 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-white/20 font-bold text-4xl tracking-widest uppercase rotate-45 pointer-events-none">Central Transit Hub</span>
                </div>

                {/* Pulse Zones */}
                <AnimatePresence>
                    {zones.map((zone) => {
                        const isActiveRoute = selectedRoute === 'comfort' && zone.id === 'B'
                            ? true
                            : selectedRoute === 'fastest' && zone.id === 'A'
                                ? true
                                : false;

                        return (
                            <motion.div
                                key={zone.id}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                                style={{ left: zone.x, top: zone.y }}
                            >
                                {/* Ping Animation Base */}
                                <span className={`absolute inline-flex h-full w-full rounded-full opacity-30 animate-ping ${zone.color}`} style={{ width: '120px', height: '120px', animationDuration: '3s' }}></span>

                                {/* Core Circle */}
                                <motion.div
                                    className={`relative flex items-center justify-center w-24 h-24 rounded-full border-4 backdrop-blur-md transition-colors duration-1000 ${zone.color.replace('bg-', 'border-')}`}
                                    animate={{
                                        backgroundColor: isActiveRoute ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.4)',
                                        scale: isActiveRoute ? 1.1 : 1,
                                    }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <div className={`w-8 h-8 rounded-full ${zone.color} shadow-lg transition-colors duration-1000`} />

                                    {/* Label */}
                                    <div className="absolute -bottom-8 whitespace-nowrap px-2 py-1 rounded bg-black/80 border border-white/10 text-xs font-medium">
                                        {zone.name}
                                    </div>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>

                {/* Draw a mock SVG line between zones based on selected route */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                    <motion.path
                        d={selectedRoute === 'fastest'
                            ? "M 30% 40% Q 50% 20% 70% 30%"
                            : selectedRoute === 'comfort'
                                ? "M 50% 70% Q 80% 60% 70% 30%"
                                : "M 30% 40% Q 50% 50% 50% 70%"}
                        stroke={selectedRoute === 'comfort' ? '#a855f7' : selectedRoute === 'fastest' ? '#ef4444' : '#3b82f6'}
                        strokeWidth="4"
                        strokeDasharray="8,8"
                        fill="transparent"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        key={selectedRoute}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                </svg>

            </div>

            {/* Gamification Coupon Modal */}
            <AnimatePresence>
                {showCoupon && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-[#1a1a1a] border border-white/10 rounded-2xl max-w-sm w-full p-6 shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-brand-safe" />
                            <div className="flex flex-col items-center text-center">
                                <div className="w-16 h-16 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
                                    <Coffee className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Smart Choice!</h3>
                                <p className="text-gray-400 mb-6">
                                    You helped reduce platform crowding by choosing the comfort route. Claim your reward!
                                </p>
                                <div className="bg-white/5 border border-white/10 rounded-lg py-3 px-6 mb-6 w-full text-xl font-mono tracking-wider font-bold text-center">
                                    CROWD-RX20
                                </div>
                                <button
                                    onClick={() => setShowCoupon(false)}
                                    className="w-full bg-brand-safe text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors active:scale-95"
                                >
                                    Claim Coupon
                                </button>
                                <button
                                    onClick={() => setShowCoupon(false)}
                                    className="mt-4 text-sm text-gray-500 hover:text-white transition-colors"
                                >
                                    Maybe Later
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
