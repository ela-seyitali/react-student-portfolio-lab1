import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Particles({ count = 1000 }) {
    const mesh = useRef();

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            // eslint-disable-next-line react-hooks/purity
            const t = Math.random() * 100;
            // eslint-disable-next-line react-hooks/purity
            const factor = 20 + Math.random() * 100;
            // eslint-disable-next-line react-hooks/purity
            const speed = 0.01 + Math.random() / 200;
            // eslint-disable-next-line react-hooks/purity
            const xFactor = -50 + Math.random() * 100;
            // eslint-disable-next-line react-hooks/purity
            const yFactor = -50 + Math.random() * 100;
            // eslint-disable-next-line react-hooks/purity
            const zFactor = -50 + Math.random() * 100;
            temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
        }
        return temp;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [count]);

    const dummy = useMemo(() => new THREE.Object3D(), []);

    useFrame((state) => {
        particles.forEach((particle, i) => {
            let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
            t = particle.t += speed / 3;
            const a = Math.cos(t) + Math.sin(t * 1) / 10;
            const b = Math.sin(t) + Math.cos(t * 2) / 10;
            const s = Math.cos(t);
            particle.mx += (state.mouse.x * 20 - particle.mx) * 0.05;
            particle.my += (state.mouse.y * 20 - particle.my) * 0.05;

            dummy.position.set(
                (particle.mx / 5) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
                (particle.my / 5) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
                (particle.my / 5) * s + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
            );
            dummy.scale.set(s * 0.5, s * 0.5, s * 0.5);
            dummy.rotation.set(s * 5, s * 5, s * 5);
            dummy.updateMatrix();
            mesh.current.setMatrixAt(i, dummy.matrix);
        });
        mesh.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={mesh} args={[null, null, count]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#8b5cf6" roughness={0} metalness={1} transparent opacity={0.6} />
        </instancedMesh>
    );
}

function FloatingShape() {
    return (
        <Float speed={4} rotationIntensity={1} floatIntensity={2}>
            <Sphere args={[1, 100, 200]} scale={20} position={[30, 20, -10]}>
                <MeshDistortMaterial
                    color="#ec4899"
                    attach="material"
                    distort={0.5}
                    speed={2}
                    roughness={0}
                    metalness={1}
                    opacity={0.15}
                    transparent
                />
            </Sphere>
        </Float>
    );
}

const Background = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none bg-[#09090b]">
            <Canvas camera={{ fov: 75, position: [0, 0, 80] }} dpr={[1, 2]}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ec4899" />
                <Particles count={isMobile ? 400 : 1200} />
                {!isMobile && <FloatingShape />}
            </Canvas>

            {/* Background Overlays */}
            <div className="absolute inset-0 bg-gradient-to-tr from-dark/95 via-transparent to-primary/5" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.05),transparent_70%)]" />
        </div>
    );
};

export default Background;
