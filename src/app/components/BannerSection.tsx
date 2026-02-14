"use client";

import Link from "next/link";
import Image from "next/image";

export default function BannerSection() {
    const handleScroll = () => {
        const section = document.getElementById("finder");
        section?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
         
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://i.ibb.co.com/Zzp3fYd4/banner.jpg"
                    alt="University Campus"
                    fill
                    className="object-cover"
                    priority
                />
               
                <div className="absolute inset-0 bg-black/50 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
            </div>

            <div className="relative z-10 max-w-4xl px-6 text-center space-y-8">
                <h1 className="text-4xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-lg">
                    Find Your Perfect University
                    <span className="text-green-400 block md:inline"> Without the Guesswork</span>
                </h1>

                <p className="text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto drop-shadow-md">
                    Search and compare universities based on location, tuition, ranking
                    and programs. Make smarter decisions for your future.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <button
                        onClick={handleScroll}
                        className="w-full sm:w-auto bg-green-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-xl"
                    >
                        Get Started
                    </button>

                    <Link
                        href="#finder"
                        className="w-full sm:w-auto backdrop-blur-md bg-white/10 border border-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all shadow-xl"
                    >
                        Explore Universities
                    </Link>
                </div>
            </div>

            {/* Bottom Curve (Optional) */}
            <div className="absolute bottom-0 w-full overflow-hidden leading-[0]">
                <svg className="relative block w-full h-[50px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M1200 120L0 120L0 0C161.333 46.6667 361.333 70 600 70C838.667 70 1038.67 46.6667 1200 0L1200 120Z" fill="#ffffff"></path>
                </svg>
            </div>
        </section>
    );
}