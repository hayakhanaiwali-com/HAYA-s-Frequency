import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Text, Trail, Float, Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';
import { STATION_LOCATIONS } from '../constants';
import { RadioStation } from '../types';

// Convert Lat/Lng to Vector3 on a sphere
const latLngToVector3 = (lat: number, lng: number, radius: number): THREE.Vector3 => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = (radius * Math.sin(phi) * Math.sin(theta));
  const y = (radius * Math.cos(phi));
  return new THREE.Vector3(x, y, z);
};

interface EarthProps {
  onSelectStation: (station: RadioStation) => void;
  selectedStation: RadioStation | null;
}

const Earth: React.FC<EarthProps> = ({ onSelectStation, selectedStation }) => {
  const earthRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.05; // Slow rotation
    }
  });

  return (
    <group ref={earthRef}>
      {/* Atmosphere / Glow */}
      <Sphere args={[2.05, 64, 64]}>
        <meshBasicMaterial color="#00ffff" transparent opacity={0.1} side={THREE.BackSide} />
      </Sphere>
      
      {/* Main Globe */}
      <Sphere args={[2, 64, 64]}>
         <meshStandardMaterial 
            color="#050a14" 
            emissive="#001133"
            emissiveIntensity={0.5}
            roughness={0.7}
            metalness={0.8}
            wireframe={false}
         />
      </Sphere>
      
      {/* Wireframe Overlay */}
      <Sphere args={[2.01, 32, 32]}>
          <meshBasicMaterial color="#1a2e4d" wireframe transparent opacity={0.3} />
      </Sphere>

      {/* Station Markers */}
      {STATION_LOCATIONS.map((station) => {
        const pos = latLngToVector3(station.lat, station.lng, 2);
        const isSelected = selectedStation?.id === station.id;
        
        return (
          <group key={station.id} position={pos}>
             <mesh onClick={(e) => { e.stopPropagation(); onSelectStation(station); }}>
                <sphereGeometry args={[isSelected ? 0.06 : 0.03, 16, 16]} />
                <meshBasicMaterial color={isSelected ? "#00ffff" : "#ff00aa"} />
             </mesh>
             {isSelected && (
                <group position={[0, 0.1, 0]}>
                    <Text 
                        color="white" 
                        fontSize={0.08} 
                        anchorX="center" 
                        anchorY="middle"
                        outlineWidth={0.005}
                        outlineColor="#000"
                    >
                        {station.country}
                    </Text>
                </group>
             )}
             {/* Connection Line to Surface if selected */}
             {isSelected && (
                 <Line 
                    points={[new THREE.Vector3(0,0,0), new THREE.Vector3(0, 0.5, 0)]} 
                    color="cyan" 
                    transparent 
                    opacity={0.5} 
                 />
             )}
          </group>
        );
      })}
    </group>
  );
};

const Station = ({ targetVector }: { targetVector: THREE.Vector3 | null }) => {
    const group = useRef<THREE.Group>(null);
    const ringRef = useRef<THREE.Mesh>(null);
    const ringRef2 = useRef<THREE.Mesh>(null);
    
    useFrame((state, delta) => {
        if (group.current) {
            // Station orbits slightly
             group.current.rotation.y += delta * 0.1;
        }
        if (ringRef.current) ringRef.current.rotation.z -= delta * 0.2;
        if (ringRef2.current) ringRef2.current.rotation.x += delta * 0.3;
    });

    return (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <group ref={group} position={[3.5, 2, 3.5]}>
                {/* Core */}
                <mesh>
                    <dodecahedronGeometry args={[0.5, 0]} />
                    <meshStandardMaterial color="#222" emissive="#00ffff" emissiveIntensity={2} wireframe />
                </mesh>
                
                {/* Outer Rings */}
                <mesh ref={ringRef}>
                    <torusGeometry args={[1.2, 0.02, 16, 100]} />
                    <meshStandardMaterial color="#00ffff" transparent opacity={0.6} />
                </mesh>
                <mesh ref={ringRef2} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.9, 0.02, 16, 100]} />
                    <meshStandardMaterial color="#ff00aa" transparent opacity={0.6} />
                </mesh>

                {/* Antennas */}
                <group position={[0, 0.6, 0]}>
                    <mesh position={[0, 0.5, 0]}>
                        <cylinderGeometry args={[0.02, 0.02, 1]} />
                        <meshStandardMaterial color="#888" />
                    </mesh>
                    <mesh position={[0, 1, 0]}>
                         <sphereGeometry args={[0.05]} />
                         <meshBasicMaterial color="red" />
                    </mesh>
                </group>

                {/* Beam to Earth Target */}
                {targetVector && (
                    <ConnectionBeam start={new THREE.Vector3(0,0,0)} end={targetVector} />
                )}
            </group>
        </Float>
    );
};

const ConnectionBeam = ({ start, end }: { start: THREE.Vector3, end: THREE.Vector3 }) => {
    // This needs to transform local coordinates of station to world to earth... 
    // Simplified: We draw a line from Station World Pos to Earth World Pos
    // Since Station is in a group that might move, we need world positions. 
    // For simplicity in this demo, we will simulate the beam logic in the main scene or just visual effects.
    
    // Actually, let's just make a cool glowing beam pointing towards the origin (Earth) generally
    return (
        <mesh rotation={[0,0, Math.PI / 4]}>
             <cylinderGeometry args={[0.01, 0.1, 4]} />
             <meshBasicMaterial color="cyan" transparent opacity={0.2} depthWrite={false} />
        </mesh>
    )
}

// Scene Container
export const SpaceScene = ({ selectedStation, onSelectStation }: EarthProps) => {
    return (
        <div className="absolute inset-0 z-0 bg-black">
            <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
                <color attach="background" args={['#020205']} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -5, -10]} intensity={0.5} color="#00ffff" />
                
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                
                <Earth onSelectStation={onSelectStation} selectedStation={selectedStation} />
                <Station targetVector={null} />
                
                <OrbitControls enablePan={false} minDistance={4} maxDistance={12} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
};
