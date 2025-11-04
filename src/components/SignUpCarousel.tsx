import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const slides = [
    {
        image: '/onboarding/team-hands.jpg',
        title: 'Collaborate Seamlessly',
        description: 'Join thousands of teams working together to achieve amazing results.'
    },
    {
        image: '/onboarding/team-hands-up.jpg',
        title: 'Celebrate Your Success',
        description: 'Track progress and celebrate milestones with your team.'
    },
    {
        image: '/onboarding/team-papers.jpg',
        title: 'Create Together',
        description: 'Build something incredible with powerful collaboration tools.'
    }
];

export function SignupCarousel() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.7, ease: 'easeInOut' }}
                    className="absolute inset-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
                    >
                        <div className="absolute inset-0 bg-black/40" />
                    </div>

                    <div className="relative h-full flex flex-col justify-end p-12">
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                        >
                            <h2 className="text-white mb-4">{slides[currentSlide].title}</h2>
                            <p className="text-white/90 max-w-md">
                                {slides[currentSlide].description}
                            </p>
                        </motion.div>

                        {/* Slide indicators */}
                        <div className="flex gap-2 mt-8">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentSlide(index)}
                                    className="group"
                                    aria-label={`Go to slide ${index + 1}`}
                                >
                                    <div className={`h-1 rounded-full transition-all duration-300 ${index === currentSlide
                                        ? 'w-12 bg-white'
                                        : 'w-8 bg-white/40 group-hover:bg-white/60'
                                        }`} />
                                </button>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
