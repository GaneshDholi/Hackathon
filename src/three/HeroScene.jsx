import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function ParticleField({ count = 700 }) {
    const points = useRef();

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            positions[i * 3 + 0] = (Math.random() - 0.5) * 14;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        return geo;
    }, [count]);

    const material = useMemo(
        () =>
            new THREE.PointsMaterial({
                size: 0.02,
                transparent: true,
                opacity: 0.55,
                depthWrite: false,
                color: new THREE.Color("#7dd3fc"),
            }),
        []
    );

    useFrame(({ clock }) => {
        if (!points.current) return;
        points.current.rotation.y = clock.getElapsedTime() * 0.03;
    });

    return <points ref={points} geometry={geometry} material={material} />;
}

export default function HeroScene() {
    const orb = useRef();
    const target = useRef({ x: 0, y: 0 });

    useFrame(({ mouse, clock }) => {
        // smooth mouse (tiny motion)
        target.current.x += (mouse.x - target.current.x) * 0.05;
        target.current.y += (mouse.y - target.current.y) * 0.05;

        if (orb.current) {
            const t = clock.getElapsedTime();
            orb.current.rotation.y = t * 0.22 + target.current.x * 0.25;
            orb.current.rotation.x = t * 0.12 - target.current.y * 0.18;
        }
    });

    return (
        <>
            <ambientLight intensity={0.75} />
            <directionalLight position={[4, 4, 4]} intensity={1.1} />
            <pointLight position={[-6, 1, 3]} intensity={0.9} color={"#a78bfa"} />

            <ParticleField />

            <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.35}>
                <mesh ref={orb} position={[0, 0.1, 0]}>
                    <icosahedronGeometry args={[1.25, 1]} />
                    <meshPhysicalMaterial
                        color="#0b1220"
                        metalness={0.65}
                        roughness={0.22}
                        clearcoat={0.9}
                        clearcoatRoughness={0.18}
                        emissive="#22d3ee"
                        emissiveIntensity={0.22}
                    />
                </mesh>
            </Float>

            <fog attach="fog" args={["#060812", 7, 18]} />
        </>
    );
}
