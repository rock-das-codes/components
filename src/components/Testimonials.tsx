import { motion } from 'framer-motion';

const testimonials = [
    "Namaste", "Hello", "Hola", "Bonjour", "Ciao", "Olà", "Guten Tag", "Salaam"
];

const Column = ({ duration = 10, reverse = false }) => (
    <div className="relative flex flex-col gap-4 overflow-hidden h-full items-center">
        <motion.div
            initial={{ y: reverse ? -200 : 0 }}
            animate={{ y: reverse ? 0 : -200 }}
            transition={{
                duration: duration,
                repeat: Infinity,
                ease: "linear"
            }}
            className="flex flex-col gap-4 items-center"
        >
            {[...testimonials, ...testimonials, ...testimonials].map((text, i) => (
                <div key={i} className="glass-panel h-32 w-32 shrink-0 flex items-center justify-center bg-surface">
                    <p className="text-gradient font-bold">"{text}"</p>
                </div>
            ))}
        </motion.div>
    </div>
);

const Testimonials = () => {
    return (
        <div className="bg-black flex justify-center items-center py-20 min-h-screen overflow-hidden">
            <div className="relative w-full max-w-6xl h-[600px] flex justify-center items-center">

                {/* Central Purple Glow (Behind everything) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none z-0" />

                {/* Grid of moving columns */}
                <div className="grid grid-cols-3 gap-8 h-full w-fit mx-auto px-8 relative z-10">
                    <Column duration={15} />
                    <Column duration={20} reverse={true} />
                    <Column duration={18} />
                </div>

                {/* VIGNETTE OVERLAYS (On top of everything) */}

                {/* 1. Blur Overlay: Blurs the edges */}
                <div className="pointer-events-none absolute inset-0 z-20 backdrop-blur-[3px] 
                    [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black_70%)]">
                </div>

                {/* 2. Black Fade Overlay: Darkens the edges into pure black */}
                <div className="pointer-events-none absolute inset-0 z-30 
                    bg-[radial-gradient(ellipse_at_center,transparent_30%,black_70%)]">
                </div>

            </div>
        </div>
    )
}

export default Testimonials
