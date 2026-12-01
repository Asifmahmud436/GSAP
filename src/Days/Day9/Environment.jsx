import { Suspense } from "react"
import { OrbitControls } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import Env from "./Env"
import ModelLoader from "./ModelLoader"

export default function Environment() {
  return (
    <div className="relative bg-black w-full h-screen canvas-viewport">
      <Suspense fallback={<ModelLoader label="Loading environment…" />}>
        <Canvas
          camera={{ position: [2, 2, 2] }}
          dpr={[1, 1.5]}
          gl={{ powerPreference: "high-performance" }}
        >
          <ambientLight intensity={5} />
          <directionalLight position={[0, -10, 5]} intensity={0.5} />
          <Env position={[0, 0, 0]} scale={0.25} />
          <OrbitControls autoRotate autoRotateSpeed={0.7} enableZoom={false} />
        </Canvas>
      </Suspense>
    </div>
  )
}

