'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'

function Sphere(props: any) {
    const mesh = useRef<THREE.Mesh>(null!)
    const [hovered, setHover] = useState(false)

    useFrame((state, delta) => {
        mesh.current.rotation.x += delta * 0.2
        mesh.current.rotation.y += delta * 0.2
    })

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh
                {...props}
                ref={mesh}
                scale={hovered ? 1.2 : 1}
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
            >
                <sphereGeometry args={[1, 64, 64]} />
                <meshStandardMaterial
                    color={props.color}
                    roughness={0.1}
                    metalness={0.8}
                    emissive={props.color}
                    emissiveIntensity={0.2}
                />
            </mesh>
        </Float>
    )
}

function Scene() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            <Sphere position={[-2, 0, 0]} color="#b026ff" />
            <Sphere position={[2, 1, -1]} color="#00f0ff" />
            <Sphere position={[0, -2, -2]} color="#ff0080" />
        </>
    )
}

export default function ThreeBackground() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 6] }}>
                <Scene />
            </Canvas>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a] pointer-events-none" />
        </div>
    )
}
