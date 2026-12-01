import { Suspense } from "react"
import { OrbitControls } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import Knight from "./Knight"
import ModelLoader from "./ModelLoader"

function KnightModel() {
  return (
    <div className="relative bg-black h-full w-full flex-1 canvas-viewport">
      <Suspense fallback={<ModelLoader label="Loading knight…" />}>
        <Canvas
          dpr={[1, 1.5]}
          gl={{ powerPreference: "high-performance" }}
          camera={{ position: [0, 0.88, 4.85], fov: 51 }}
        >
          <ambientLight intensity={5} />
          <directionalLight position={[0, 1, 1]} intensity={5} />
          <Knight scale={1.42} position={[0, -1.28, 0]} />
          <OrbitControls
            autoRotate
            autoRotateSpeed={1.4}
            enableZoom={false}
            target={[0, 0.48, 0]}
          />
        </Canvas>
      </Suspense>
    </div>
  )
}

export default KnightModel