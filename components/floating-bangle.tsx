"use client"

import { useRef, useEffect, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment } from "@react-three/drei"
import type * as THREE from "three"

function BangleModel() {
  const meshRef = useRef<THREE.Group>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [scale, setScale] = useState(0.5) // default desktop scale

  // ✅ Responsive scale based on screen width
  useEffect(() => {
    const updateScale = () => {
      const width = window.innerWidth

      if (width < 640) {
        // mobile
        setScale(0.3)
      } else if (width < 1024) {
        // tablet
        setScale(0.4)
      } else {
        // desktop
        setScale(0.5)
      }
    }

    updateScale()
    window.addEventListener("resize", updateScale)
    return () => window.removeEventListener("resize", updateScale)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += (mousePos.y - meshRef.current.rotation.x) * 0.08
      meshRef.current.rotation.y += (mousePos.x - meshRef.current.rotation.y) * 0.08
      meshRef.current.position.y = Math.sin(Date.now() * 0.0006) * 0.05
    }
  })

  const BEAD_COUNT = 5
  const RADIUS = 0.8 // ring radius

  return (
    <group ref={meshRef} scale={[scale, scale, scale]}>
      {/* 🟡 MAIN THICK GOLD BANGLE */}
      <mesh>
        <torusGeometry args={[RADIUS, 0.035, 64, 260]} />
        <meshPhysicalMaterial
          color="#F4C542"
          metalness={1}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.05}
          reflectivity={1}
        />
      </mesh>

      {/* 🔥 5 Knots Completely Aligned on Circle */}
      {Array.from({ length: BEAD_COUNT }).map((_, i) => {
        const angle = (i / BEAD_COUNT) * Math.PI * 2
        const radiusForBeads = RADIUS + 0.003

        const x = Math.cos(angle) * radiusForBeads
        const y = Math.sin(angle) * radiusForBeads
        const z = 0

        return (
          <group key={`cluster-${i}`} position={[x, y, z]} rotation={[0, 0, angle]}>
            {/* 3 CIRCULAR STACKS -> Rope/Knot Effect */}
            {[-0.018, 0, 0.018].map((offset, j) => (
              <mesh key={j} position={[0, offset, 0]}>
                <cylinderGeometry args={[0.06, 0.05, 0.018, 28]} />
                <meshPhysicalMaterial
                  color="#E8B93A"
                  metalness={1}
                  roughness={0.22}
                  clearcoat={0.8}
                  clearcoatRoughness={0.08}
                />
              </mesh>
            ))}
          </group>
        )
      })}

      <Environment preset="studio" />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 5]} intensity={2.3} />
      <pointLight position={[0, 2, 3]} intensity={1.8} />
    </group>
  )
}

export function FloatingBangle() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0.2, 1.5], fov: 45 }}
        gl={{ alpha: true, antialias: true, precision: "highp" }}
      >
        <BangleModel />
      </Canvas>
    </div>
  )
}
