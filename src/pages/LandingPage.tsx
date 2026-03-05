import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Map, Armchair, Shield, ArrowRight } from 'lucide-react';
import { GsapBackground } from '../components/GsapBackground';

export default function LandingPage() {
    const navigate = useNavigate();

    const features = [
        {
            title: 'Live Heatmaps',
            description: 'Real-time visual density tracking across all major transit hubs.',
            icon: Map,
            color: 'text-brand-safe',
        },
        {
            title: 'Comfort Routing',
            description: 'Discover alternate paths optimized for seating and discounts.',
            icon: Armchair,
            color: 'text-purple-400',
        },
        {
            title: 'Safety Corridors',
            description: 'AI-monitored well-lit routes with active security presence.',
            icon: Shield,
            color: 'text-brand-warning',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
            <GsapBackground />

            <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center">
                {/* Hero Text */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="mb-12"
                >
                    <div className="inline-block mb-4 px-4 py-1 rounded-full bg-brand-safe/10 border border-brand-safe/20 text-brand-safe text-sm font-medium tracking-wide">
                        Next-Gen Urban Mobility
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                        Predict the Crowd. <br />
                        <span className="bg-gradient-to-r from-brand-safe via-purple-400 to-pink-500 bg-clip-text text-transparent">
                            Own Your Time.
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
                        AI-powered real-time crowd forecasting for smarter, safer, and more comfortable urban travel.
                    </p>
                </motion.div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mb-20"
                >
                    <button
                        onClick={() => navigate('/map')}
                        className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-brand-safe border border-transparent rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-safe focus:ring-offset-brand-bg active:scale-95"
                    >
                        Find My Route
                        <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
                >
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-xl transition-colors hover:bg-white/10 text-left"
                            >
                                <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 border border-white/5`}>
                                    <Icon className={`w-6 h-6 ${feature.color}`} />
                                </div>
                                <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </div>
    );
}
