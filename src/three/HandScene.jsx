import { Environment, Float, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function HandScene() {
  const group = useRef();
  const model = useGLTF("../public/models/robot.glb"); // you must add this file

  // Subtle motion (premium)
  useFrame(({ mouse }) => {
    if (!group.current) return;
    group.current.rotation.y += ((mouse.x * 0.35) - group.current.rotation.y) * 0.05;
    group.current.rotation.x += ((-mouse.y * 0.18) - group.current.rotation.x) * 0.05;
  });

  return (
    <>
      {/* clean lighting */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 4, 4]} intensity={1.2} />
      <pointLight position={[-5, 1, 2]} intensity={1.0} color={"#a78bfa"} />
      <pointLight position={[5, -1, 2]} intensity={0.9} color={"#22d3ee"} />

      <Environment preset="city" />

      <Float speed={0.9} rotationIntensity={0.15} floatIntensity={0.25}>
        <group ref={group} position={[0, -0.2, 0]} scale={1.25}>
          <primitive object={model.scene} />
        </group>
      </Float>
    </>
  );
}

useGLTF.preload("../public/models/robot.glb");
