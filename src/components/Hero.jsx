import { useLayoutEffect, useRef } from "react";
import { eventData } from "../data/event.js";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import RobotShowcase from "../three/RobotStage.jsx";
import gsap from "gsap";

export default function Hero() {
    const ref = useRef(null);
    const heroRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            // 1. Initial Load Animation
            tl.fromTo(".hero-frame", 
                { opacity: 0, scale: 0.95, y: 20 }, 
                { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: "expo.out" }
            )
            .fromTo(".hx", 
                { y: 20, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, 
                "-=0.8"
            )
            .fromTo(".btns", 
                { y: 15, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.8 }, 
                "-=0.6"
            )
            .fromTo(".hero-model", 
                { opacity: 0, scale: 0.9, x: 20 }, 
                { opacity: 1, scale: 1, x: 0, duration: 1.2, ease: "expo.out" }, 
                "-=1.0"
            );

            // 2. Text Underline Animation
            gsap.fromTo(".underline-anim", 
                { width: "0%" }, 
                { width: "100%", duration: 1.2, delay: 0.5, ease: "power4.out" }
            );

            // 3. Mouse Move Parallax Effect
            const moveBackground = (e) => {
                const { clientX, clientY } = e;
                const xPos = (clientX / window.innerWidth - 0.5);
                const yPos = (clientY / window.innerHeight - 0.5);

                gsap.to(".hero-stars", { x: xPos * 30, y: yPos * 30, duration: 2, ease: "power2.out" });
                gsap.to(".hero-bg", { x: xPos * -20, y: yPos * -20, duration: 2, ease: "power2.out" });
                gsap.to(".hero-wave", { rotationX: 62 + yPos * 5, x: xPos * 10, duration: 2, ease: "power2.out" });
            };

            window.addEventListener("mousemove", moveBackground);
            return () => window.removeEventListener("mousemove", moveBackground);

        }, ref);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} className="relative mx-auto w-full max-w-[1400px] px-5 pt-6 pb-14 sm:px-8 sm:pt-10 overflow-hidden">
            <div ref={heroRef} className="hero-genesis hero-frame relative z-10 w-full">
                
                {/* --- Background Layers (Parallax Targets) --- */}
                <div className="absolute inset-0 hero-bg scale-110" />
                <div className="absolute inset-0 hero-stars opacity-[0.6] scale-110" />
                <div className="absolute inset-0 vignette pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-[50%] hero-wave opacity-[0.6]" />

                {/* --- Content Grid --- */}
                <div className="relative grid gap-12 px-6 py-14 sm:px-12 sm:py-20 lg:grid-cols-2 lg:items-center">
                    
                    {/* LEFT CONTENT */}
                    <div className="relative z-20">
                        {/* Pill Tag */}
                        <div className="hx inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                            </span>
                            {eventData.mode}
                        </div>

                        {/* Heading */}
                        <h1 className="hx mt-6 text-[clamp(40px,5vw,72px)] font-bold tracking-tight leading-[1.05] text-white">
                            <span className="block text-white/95">{eventData.name.split(" ")[0]}</span>
                            <span className="text-gradient relative inline-block">
                                {eventData.name.replace(eventData.name.split(" ")[0], "").trim()}
                                <span className="underline-anim absolute -bottom-1 left-0 h-[4px] rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
                            </span>
                        </h1>

                        <p className="hx mt-5 max-w-xl text-lg text-white/60 font-light leading-relaxed">
                            {eventData.tagline}
                        </p>

                        {/* CTA Buttons */}
                        <div className="btns mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                            <a
                                href={eventData.registerLink}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-primary group relative inline-flex items-center justify-center overflow-hidden px-8 py-3.5 text-sm font-bold"
                            >
                                <span className="relative z-10">Register Now</span>
                                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-cyan-300 via-purple-300 to-cyan-300 transition-transform duration-500 ease-in-out opacity-20 mix-blend-overlay"></div>
                            </a>

                            <a
                                href="#schedule"
                                className="btn-ghost group inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold"
                            >
                                <span className="group-hover:text-white transition-colors">View Schedule</span>
                            </a>
                        </div>

                        {/* Meta Data Grid */}
                        <div className="hx mt-12 grid gap-4 grid-cols-3 border-t border-white/10 pt-8">
                            <MetaCard title="Date" value={eventData.date} icon="📅" />
                            <MetaCard title="Venue" value={eventData.venue} icon="📍" />
                            <MetaCard title="Mode" value={eventData.mode} icon="🎮" />
                        </div>
                    </div>

                    {/* RIGHT 3D MODEL */}
                    <div className="hero-model relative h-[450px] w-full sm:h-[550px] lg:h-[600px] touch-none select-none">
                         {/* Glass Container behind robot */}
                        <div className="absolute inset-4 rounded-[30px] bg-gradient-to-b from-white/5 to-transparent border border-white/5 shadow-2xl backdrop-blur-sm" />
                        
                        <Canvas
                            className="w-full h-full relative z-10"
                            dpr={[1, 2]} // Support high DPI screens
                            shadows
                            camera={{ position: [0, 0, 7], fov: 35, near: 0.1, far: 200 }}
                            gl={{ 
                                antialias: true, 
                                alpha: true,
                                toneMapping: THREE.ACESFilmicToneMapping,
                                toneMappingExposure: 1.2
                            }}
                        >
                            <RobotShowcase />
                        </Canvas>

                        {/* Badges Overlay */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                            {["Mentors", "Swags", "Prizes"].map((text) => (
                                <div key={text} className="backdrop-blur-md bg-black/30 border border-white/10 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider text-white/70 shadow-lg">
                                    {text}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function MetaCard({ title, value, icon }) {
    return (
        <div>
            <div className="text-xs font-medium uppercase tracking-wider text-white/40 mb-1">{title}</div>
            <div className="text-sm font-semibold text-white/90 flex items-center gap-2">
                {value}
            </div>
        </div>
    );
}