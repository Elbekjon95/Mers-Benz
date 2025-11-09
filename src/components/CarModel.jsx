import { useGLTF } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import modelPath from '../assets/fon/scene.gltf?url';

const CarModel = () => {
  const { scene } = useGLTF(modelPath, true);
  const modelRef = useRef();

  const clonedScene = useMemo(() => {
    const clone = scene.clone();
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = false;
        child.receiveShadow = false;
        child.frustumCulled = true;
      }
    });
    return clone;
  }, [scene]);

  return (
    <primitive 
      ref={modelRef}
      object={clonedScene} 
      scale={0.8} 
      position={[0, -1, 0]} 
    />
  );
};

export default CarModel;
