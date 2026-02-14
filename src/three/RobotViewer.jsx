import { Bounds, Center, Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense, useEffect } from "react";
import * as THREE from "three";

function CleanModel({ url }) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    // --- 1) collect mesh "sizes" to detect huge background objects ---
    const diags = [];
    scene.traverse((o) => {
      if (!o.isMesh) return;
      const box = new THREE.Box3().setFromObject(o);
      const size = new THREE.Vector3();
      box.getSize(size);
      const diag = size.length();
      if (Number.isFinite(diag) && diag > 0) diags.push(diag);
    });

    diags.sort((a, b) => a - b);
    const p60 = diags[Math.floor(diags.length * 0.6)] || 1; // typical object size

    // --- 2) hide meshes that are WAY bigger than typical (background/base) ---
    scene.traverse((o) => {
      if (!o.isMesh) return;

      const box = new THREE.Box3().setFromObject(o);
      const size = new THREE.Vector3();
      box.getSize(size);
      const diag = size.length();

      // If it’s 4x bigger than typical, it’s probably the base/background
      if (diag > p60 * 4) o.visible = false;

      // nice rendering
      o.castShadow = true;
      o.receiveShadow = true;

      if (o.material) {
        o.material.envMapIntensity = 1.15;
        o.material.needsUpdate = true;
      }
    });
  }, [scene]);

  // If the robot is facing wrong, tweak this rotation first:
  // const ROT = [0, Math.PI, 0]; OR [-Math.PI/2, 0, 0]
  const ROT = [0.15, -0.35, 0];

  return (
    <group rotation={ROT}>
      <primitive object={scene} />
    </group>
  );
}

export default function RobotViewer() {
  return (
    <>
      {/* lights */}
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 6, 5]} intensity={1.2} castShadow />
      <pointLight position={[-5, 1, 3]} intensity={0.8} color={"#a78bfa"} />
      <pointLight position={[5, -1, 2]} intensity={0.7} color={"#22d3ee"} />

      <Environment preset="city" />

      {/* Auto-center + auto-fit camera */}
      <Suspense fallback={null}>
        <Bounds fit clip observe margin={1.15}>
          <Center>
            <CleanModel url="/models/robot.glb" />
          </Center>
        </Bounds>
      </Suspense>

      {/* User can move/zoom/pan like Sketchfab */}
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
        zoomSpeed={0.9}
        panSpeed={0.7}
        minDistance={1.8}
        maxDistance={10}
        minPolarAngle={0.1}
        maxPolarAngle={Math.PI - 0.1}
      />
    </>
  );
}

useGLTF.preload("/models/robot.glb");
