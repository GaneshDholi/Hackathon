import {
  Environment,
  OrbitControls,
  useGLTF,
  ContactShadows,
  Sparkles,
} from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Tune these 3 values to match your Image-2 look
 */
const CAMERA = {
  fov: 35,       // smaller = more zoom (try 24-32)
  dist: 3.2,     // smaller = closer (try 2.1 - 3.2)
  posX: 0.35,     // slight side angle like Image-2
  posY: 1.05,     // camera height
  lookY: 0.6,    // look-at height (head/chest)
};

const MODEL = {
  zoom: 1.25,     // bigger = model fills more (try 1.1 - 1.8)
};

const CLEANUP = {
  ignoreNeedles: true, // ignore long spike-like meshes for framing
  ignoreFlats: true,   // ignore big flat discs/planes for framing
  hugeFactor: 3.0,     // ignore meshes much larger than typical
  bigWeirdFactor: 1.6,
  spikeOpacity: 0.18,  // make spikes semi-transparent so robot is visible
};

/**
 * Build a "focus bounding box" that ignores huge/flat/needle meshes (disc/spikes),
 * then center+scale based on that focus box.
 */
function useFocusBox(scene) {
  return useMemo(() => {
    if (!scene) return null;

    // Collect mesh sizes to get a "typical" object size
    const diags = [];
    const meshInfo = [];

    scene.traverse((o) => {
      if (!o.isMesh) return;

      const box = new THREE.Box3().setFromObject(o);
      const size = new THREE.Vector3();
      box.getSize(size);

      const diag = size.length();
      const dims = [size.x, size.y, size.z].sort((a, b) => a - b);
      const min = dims[0];
      const mid = dims[1];
      const max = dims[2] || 1;
      const minRatio = min / max;
      const midRatio = mid / max;

      if (Number.isFinite(diag) && diag > 0) diags.push(diag);

      meshInfo.push({
        mesh: o,
        size,
        diag,
        minRatio,
        midRatio,
      });
    });

    const coreDiags = meshInfo
      .filter((m) => m.minRatio > 0.05 && m.midRatio > 0.18)
      .map((m) => m.diag);

    const base = coreDiags.length > 0 ? coreDiags : diags;
    base.sort((a, b) => a - b);
    const typical = base[Math.floor(base.length * 0.5)] || 1; // median

    const focusBox = new THREE.Box3().makeEmpty();

    const isOutlier = (info) => {
      const { diag, minRatio, midRatio } = info;

      const huge = diag > typical * CLEANUP.hugeFactor; // very big background
      const veryFlat = minRatio < 0.02 && midRatio < 0.25; // disc/planes
      const veryNeedle = midRatio < 0.08 && minRatio < 0.02; // spikes/long rods
      const largeEnough = diag > typical * 0.5;

      const weird =
        (CLEANUP.ignoreNeedles && veryNeedle) ||
        (CLEANUP.ignoreFlats && veryFlat);

      const bigAndWeird = diag > typical * CLEANUP.bigWeirdFactor && (veryFlat || veryNeedle);

      return huge || (weird && largeEnough) || bigAndWeird;
    };

    // Expand focus box with only non-outlier meshes
    for (const info of meshInfo) {
      const { mesh, minRatio, midRatio } = info;
      const outlier = isOutlier(info);
      const isNeedle = midRatio < 0.08 && minRatio < 0.02;

      // shadows + mild material boost
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      // Make needle spikes semi-transparent (clone to avoid affecting shared materials)
      if (CLEANUP.ignoreNeedles && isNeedle && !mesh.isSkinnedMesh) {
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => {
            if (!m) return m;
            const cloned = m.clone();
            cloned.transparent = true;
            cloned.opacity = CLEANUP.spikeOpacity;
            cloned.depthWrite = false;
            return cloned;
          });
        } else if (mesh.material) {
          const cloned = mesh.material.clone();
          cloned.transparent = true;
          cloned.opacity = CLEANUP.spikeOpacity;
          cloned.depthWrite = false;
          mesh.material = cloned;
        }
      }

      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m) => {
        if (!m) return;
        if ("envMapIntensity" in m) m.envMapIntensity = 1.2;
        m.needsUpdate = true;
      });

      if (!outlier) {
        focusBox.expandByObject(mesh);
      }
    }

    // fallback if focusBox ended empty
    if (focusBox.isEmpty()) {
      focusBox.setFromObject(scene);
    }

    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    focusBox.getCenter(center);
    focusBox.getSize(size);

    return { focusBox, center, size };
  }, [scene]);
}

/**
 * Force a cinematic camera angle like Image-2
 */
function HeroCamera({ size, controlsRef }) {
  const { camera } = useThree();
  const hasSet = useRef(false);

  useLayoutEffect(() => {
    if (!size || hasSet.current) return;

    camera.fov = CAMERA.fov;

    // distance based on model size (so it stays consistent)
    const maxDim = Math.max(size.x, size.y, size.z);
    const dist = CAMERA.dist + maxDim * 0.2; // slight scale compensation

    camera.position.set(CAMERA.posX, CAMERA.posY, dist);
    camera.lookAt(0, CAMERA.lookY, 0);
    camera.near = Math.max(0.05, maxDim / 100);
    camera.far = Math.max(50, maxDim * 20);
    camera.updateProjectionMatrix();

    if (controlsRef?.current) {
      controlsRef.current.target.set(0, CAMERA.lookY, 0);
      controlsRef.current.minDistance = Math.max(0.8, maxDim * 0.8);
      controlsRef.current.maxDistance = Math.max(6, maxDim * 6);
      controlsRef.current.update();
    }

    hasSet.current = true;
  }, [camera, size, controlsRef]);

  return null;
}

function Model({ url, controlsRef }) {
  const { scene } = useGLTF(url);

  const focus = useFocusBox(scene);

  // Auto center + scale based on focusBox (robot-only box)
  const { centeredPosition, scale, autoRotate, scaledSize } = useMemo(() => {
    if (!focus) {
      return { centeredPosition: [0, 0, 0], scale: 1, autoRotate: [0, 0, 0], scaledSize: null };
    }

    const { center, size } = focus;

    // center model to origin
    const centeredPosition = [-center.x, -center.y, -center.z];

    // scale so it fills view more
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = (2.2 / maxDim) * MODEL.zoom;

    // Optional auto-rotation if model appears "flat" (helps many GLBs)
    // If Y is very small compared to others, rotate Z-up -> Y-up
    const ySmall = size.y < Math.min(size.x, size.z) * 0.55;
    const autoRotate = ySmall ? [-Math.PI / 2, 0, 0] : [0, 0, 0];

    const scaledSize = size.clone().multiplyScalar(scale);

    return { centeredPosition, scale, autoRotate, scaledSize };
  }, [focus]);

  return (
    <>
      {scaledSize && <HeroCamera size={scaledSize} controlsRef={controlsRef} />}

      <group scale={scale} rotation={autoRotate}>
        <primitive object={scene} position={centeredPosition} />
      </group>
    </>
  );
}

export default function RobotShowcase() {
  const controlsRef = useRef(null);

  return (
    <>
      {/* --- LIGHTING --- */}
      <ambientLight intensity={0.35} />

      <directionalLight
        position={[6, 10, 6]}
        intensity={1.0}
        color="#ffffff"
        castShadow
        shadow-bias={-0.0001}
      />

      {/* Soft rim lights (subtle, near-white) */}
      <spotLight
        position={[-5, 5, -5]}
        intensity={0.9}
        color="#e9d5ff"
        angle={0.5}
        penumbra={1}
      />
      <spotLight
        position={[5, 5, -5]}
        intensity={0.9}
        color="#cffafe"
        angle={0.5}
        penumbra={1}
      />

      <Environment preset="night" blur={0.6} />

      <Suspense fallback={null}>
        <Model url="/models/robot.glb" controlsRef={controlsRef} />

        <ContactShadows
          opacity={0.35}
          scale={12}
          blur={2.8}
          far={7}
          resolution={256}
          color="#cbd5e1"
        />

        <Sparkles
          count={18}
          scale={3.2}
          size={3}
          speed={0.35}
          opacity={0.25}
          color="#ffffff"
        />
      </Suspense>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.7}
        zoomSpeed={0.9}
        panSpeed={0.5}
        enablePan={false}
        minPolarAngle={0.15}
        maxPolarAngle={Math.PI - 0.15}
      />
    </>
  );
}

useGLTF.preload("/models/robot.glb");
