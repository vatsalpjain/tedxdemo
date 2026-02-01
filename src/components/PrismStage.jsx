import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Text3D, OrbitControls, Center, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Configuration
const FONT_PATH = '/fonts/helvetiker_bold.typeface.json';

const textSettings = {
    font: FONT_PATH,
    size: 1.5,
    height: 0.4,
    curveSegments: 12,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelOffset: 0,
    bevelSegments: 5,
};

const redMaterial = new THREE.MeshStandardMaterial({
    color: '#D92424',
    roughness: 0.3,
    metalness: 0.1,
});

const whiteMaterial = new THREE.MeshStandardMaterial({
    color: '#EFEFEF',
    roughness: 0.3,
    metalness: 0.1,
});

const PrismStage = () => {
    // 1. Create specific target objects for the lights to follow
    const leftTarget = useMemo(() => {
        const t = new THREE.Object3D();
        t.position.set(-8, 0, 2); // Center of "PRISM OF"
        return t;
    }, []);

    const rightTarget = useMemo(() => {
        const t = new THREE.Object3D();
        t.position.set(6, 0, 0); // Center of "PERSPECTIVES"
        return t;
    }, []);

    return (
        <Canvas shadows gl={{ antialias: true }} camera={{ position: [0, 2, 18], fov: 45 }}>
            <color attach="background" args={['#050505']} />

            {/* --- Crucial: Add targets to the scene so lights can find them --- */}
            <primitive object={leftTarget} />
            <primitive object={rightTarget} />

            <ambientLight intensity={0.1} />

            {/* --- Light 1: Left Side --- */}
            <spotLight
                position={[-10, 20, 10]} // Positioned above the Left Text
                target={leftTarget}      // LOCKED to the Left Target
                angle={0.3}
                penumbra={0.4}
                intensity={1200}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-bias={-0.0001}
            />

            {/* --- Light 2: Right Side --- */}
            <spotLight
                position={[10, 20, 10]}  // Positioned above the Right Text
                target={rightTarget}     // LOCKED to the Right Target
                angle={0.35}
                penumbra={0.4}
                intensity={1200}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-bias={-0.0001}
            />

            {/* --- Text Content --- */}
            <Center position={[0, 0.75, -4]}>
                <group> 
                    <Text3D 
                        material={redMaterial} 
                        {...textSettings} 
                        position={[-10.2, 0, 2]} 
                        rotation={[0, 0.25, 0]} 
                    >
                        PRISM OF
                    </Text3D>

                    <Text3D 
                        material={whiteMaterial} 
                        {...textSettings} 
                        position={[1.2, 0, 0]} 
                        rotation={[0, -0.25, 0]}
                    >
                        PERSPECTIVES
                    </Text3D>
                </group>
            </Center>

            {/* --- STAGE & STAIRS (UPDATED) --- */}
            <group>
                {/* 1. The Main Stage Platform (UNCHANGED) */}
                <mesh position={[0, -2.5, -5]} receiveShadow>
                    <boxGeometry args={[30, 5, 15]} /> 
                    <meshStandardMaterial color="#0a0a0a" roughness={0.5} metalness={0.2} />
                </mesh>

                {/* 2. The Stairs (SMALLER & ADDED ONE) */}
                {/* New Dimensions: Width: 3 (was 5), Height: 0.35 (was 0.5), Depth: 0.8 (was 1.2) */}
                
                {/* Step 1 (Top) */}
                <mesh position={[0, -0.175, 2.9]} receiveShadow>
                    <boxGeometry args={[3.5, 0.35, 0.8]} />
                    <meshStandardMaterial color="#0a0a0a" roughness={0.5} metalness={0.2} />
                </mesh>

                {/* Step 2 */}
                <mesh position={[0, -0.525, 3.7]} receiveShadow>
                    <boxGeometry args={[3.5, 0.35, 0.6]} />
                    <meshStandardMaterial color="#0a0a0a" roughness={0.5} metalness={0.2} />
                </mesh>

                {/* Step 3 */}
                <mesh position={[0, -0.875, 4.5]} receiveShadow>
                    <boxGeometry args={[3.5, 0.35, 0.6]} />
                    <meshStandardMaterial color="#0a0a0a" roughness={0.5} metalness={0.2} />
                </mesh>

                {/* Step 4 */}
                <mesh position={[0, -1.225, 5.3]} receiveShadow>
                    <boxGeometry args={[3.5, 0.35, 0.6]} />
                    <meshStandardMaterial color="#0a0a0a" roughness={0.5} metalness={0.2} />
                </mesh>

                {/* Step 5 */}
                <mesh position={[0, -1.575, 6.1]} receiveShadow>
                    <boxGeometry args={[3.5, 0.35, 0.6]} />
                    <meshStandardMaterial color="#0a0a0a" roughness={0.5} metalness={0.2} />
                </mesh>
            </group>

            <OrbitControls makeDefault minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} maxDistance={20} minDistance={15} />
            <Environment preset="city" environmentIntensity={0.4} />
        </Canvas>
    );
};

export default PrismStage;