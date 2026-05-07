import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function RubberSeal(props: any) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} {...props} castShadow receiveShadow>
        {/* TorusGeometry args: [radius, tube, radialSegments, tubularSegments] */}
        <torusGeometry args={[1.5, 0.4, 32, 100]} />
        <meshStandardMaterial
          color="#111111"
          roughness={0.7}
          metalness={0.1}
          envMapIntensity={1}
        />
      </mesh>
      
      {/* Add a smaller inner ring to make it look like a customized part */}
      <mesh position={[0,0,0]} rotation={[Math.PI/2, 0, 0]}>
         <cylinderGeometry args={[1.1, 1.1, 0.5, 64]} />
         <meshStandardMaterial color="#2d2d2d" roughness={0.6} />
      </mesh>
    </Float>
  );
}

export function Hero3D() {
  return (
    <div className="w-full h-[500px] lg:h-[700px] relative z-10">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FF4E00" />
        
        <RubberSeal />
        
        <Environment preset="city" />
        <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
      </Canvas>
    </div>
  );
}
