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

    // 2. New Target for the Stage Light (Points at the stairs)
    const stageTarget = useMemo(() => {
        const t = new THREE.Object3D();
        t.position.set(0, -2, 5); // Points at the middle of the stairs
        return t;
    }, []);

    return (
        // CAMER UPDATED: Position [0, 1, 24] - Lower and further back (Audience View)
        <Canvas shadows gl={{ antialias: true }} camera={{ position: [0, 1, 24], fov: 45 }}>
            <color attach="background" args={['#050505']} />

            {/* --- Targets --- */}
            <primitive object={leftTarget} />
            <primitive object={rightTarget} />
            <primitive object={stageTarget} />

            {/* --- Base Ambient --- */}
            <ambientLight intensity={0.2} />

            {/* --- Light 1: Left Text Highlight --- */}
            <spotLight
                position={[-12, 15, 12]} 
                target={leftTarget}      
                angle={0.25}
                penumbra={0.4}
                intensity={1000}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-bias={-0.0001}
            />

            {/* --- Light 2: Right Text Highlight --- */}
            <spotLight
                position={[12, 15, 12]} 
                target={rightTarget}    
                angle={0.3}
                penumbra={0.4}
                intensity={1000}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-bias={-0.0001}
            />

            {/* --- THEATRICAL FRONT LIGHT --- */}
            <spotLight
                position={[0, 10, 40]}   
                target={stageTarget}     
                angle={0.5}              
                penumbra={0.9}           
                intensity={800}          
                castShadow
                shadow-bias={-0.0001}
            />

            {/* --- RIM LIGHT --- */}
            <spotLight
                position={[0, 10, -20]} 
                lookAt={() => new THREE.Vector3(0,0,0)}
                angle={2.0}
                intensity={300}
                penumbra={2}
                color="#ffffff"         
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

            {/* --- STAGE, STAIRS & FLOOR --- */}
            <group>
                {/* 1. THE FLOOR */}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.1, -2.65]} receiveShadow>
                    <planeGeometry args={[35, 22]} /> 
                    <meshStandardMaterial color="#050505" roughness={0.9} metalness={0.1} />
                </mesh>

                {/* 2. The Main Stage Platform */}
                <mesh position={[0, -1.05, -5]} receiveShadow>
                    <boxGeometry args={[30, 2.1, 15]} /> 
                    <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0.2} />
                </mesh>

                {/* 3. The Solid Stairs */}
                
                {/* Step 1 (Top) */}
                <mesh position={[0, -1.05, 2.9]} receiveShadow>
                    <boxGeometry args={[3.5, 2.1, 0.8]} /> 
                    <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0.1} />
                </mesh>

                {/* Step 2 */}
                <mesh position={[0, -1.225, 3.7]} receiveShadow>
                    <boxGeometry args={[3.5, 1.75, 0.6]} /> 
                    <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0.1} />
                </mesh>

                {/* Step 3 */}
                <mesh position={[0, -1.4, 4.5]} receiveShadow>
                    <boxGeometry args={[3.5, 1.4, 0.6]} /> 
                    <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0.1} />
                </mesh>

                {/* Step 4 */}
                <mesh position={[0, -1.575, 5.3]} receiveShadow>
                    <boxGeometry args={[3.5, 1.05, 0.6]} /> 
                    <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0.1} />
                </mesh>

                {/* Step 5 */}
                <mesh position={[0, -1.75, 6.1]} receiveShadow>
                    <boxGeometry args={[3.5, 0.7, 0.6]} /> 
                    <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0.1} />
                </mesh>

                {/* Step 6 (Bottom) */}
                <mesh position={[0, -1.925, 6.9]} receiveShadow>
                    <boxGeometry args={[3.5, 0.35, 0.6]} /> 
                    <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0.1} />
                </mesh>
            </group>

            {/* CONTROLS UPDATED: Restricted for "Audience View" */}
            <OrbitControls 
                makeDefault 
                enablePan={false}                // Prevent moving the camera sideways (panning)
                minPolarAngle={Math.PI / 2.3}    // Lock Vertical: Can't look from too high
                maxPolarAngle={Math.PI / 2.0}    // Lock Vertical: Can't look from below floor
                minAzimuthAngle={-Math.PI / 1.5}   // Lock Horizontal: Max 270 degrees Left
                maxAzimuthAngle={Math.PI / 1.5}    // Lock Horizontal: Max 270 degrees Right
                maxDistance={30} 
                minDistance={15} 
            />
            <Environment preset="city" environmentIntensity={0.4} />
        </Canvas>
    );
};

export default PrismStage;