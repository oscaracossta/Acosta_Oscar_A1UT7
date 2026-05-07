import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function EjAR() {
  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <Canvas camera={{ position: [0, 2, 5] }}>

        <ambientLight intensity={1} />

        <directionalLight position={[5, 5, 5]} intensity={1.5} />

        <mesh position={[0, 0, 0]} rotation={[0, 0, 0]}>
          <coneGeometry args={[1, 2, 32]} />
         
          <meshStandardMaterial color="#ff5733" metalness={0.6} roughness={0.4}/>

        </mesh>

        <OrbitControls />

      </Canvas>
    </div>
  )
}

export default EjAR;