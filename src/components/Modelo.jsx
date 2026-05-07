import { useLoader } from "@react-three/fiber"; 
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";  

function Modelo() {
    const gltf = useLoader(GLTFLoader, "/RangeRover.glb");

    return (
        <primitive 
            object={gltf.scene}
            scale={0.9}
            position={[0, 0, -6]}
            rotation={[0, Math.PI, 0]}
        />
    );
}

export default Modelo;