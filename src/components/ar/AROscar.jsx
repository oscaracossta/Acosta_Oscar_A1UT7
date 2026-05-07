import { Canvas } from "@react-three/fiber"; 
import { ARButton, XR } from "@react-three/xr";
import { OrbitControls  } from "@react-three/drei";
import Modelo from "../Modelo";

function AROscar() {
    return (
    <div style={{ height: '100vh', width: '100%' }}>
      <ARButton />
      <Canvas style={{ height: '100%', width: '100%' }}>
        <XR>
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} />
          <pointLight position={[0, 2, 0]} intensity={0.5} />

          <Modelo />

          <OrbitControls
            enableZoom={true}       
            enablePan={true}        
            enableRotate={true}     
          />
        </XR>
      </Canvas>
    </div>
  );
} 

export default AROscar;