"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EdgesGeometry, ExtrudeGeometry, Shape, Vector3 } from "three";
import {
  DISTRICT_SCALE,
  districtLayouts,
  districtWorld,
  silhouettePoints,
} from "@/components/content/districtGeometry";

const overviewPosition: [number, number, number] = [0, 1.4, 15];
const overviewLook: [number, number, number] = [0, 0.7, 0];

function SceneGuards({ onLost }: { onLost: () => void }) {
  const gl = useThree((state) => state.gl);
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const setFrameloop = useThree((state) => state.setFrameloop);

  useEffect(() => {
    gl.setClearColor("#141311");
    camera.lookAt(...overviewLook);
    invalidate();

    const lost = (event: Event) => {
      event.preventDefault();
      onLost();
    };
    const onVisibility = () => {
      setFrameloop(document.hidden ? "never" : "demand");
      if (!document.hidden) invalidate();
    };

    gl.domElement.addEventListener("webglcontextlost", lost);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      gl.domElement.removeEventListener("webglcontextlost", lost);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [camera, gl, invalidate, onLost, setFrameloop]);

  return null;
}

function CameraRig({
  focus,
  calm,
}: {
  focus: [number, number, number] | null;
  calm: boolean;
}) {
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const goal = useRef(new Vector3(...overviewPosition));
  const look = useRef(new Vector3(...overviewLook));
  const animating = useRef(false);

  useEffect(() => {
    if (focus) {
      look.current.set(focus[0], focus[1], focus[2]);
      goal.current.set(focus[0] * 0.55, focus[1] * 0.55 + 0.45, 8.6);
    } else {
      look.current.set(...overviewLook);
      goal.current.set(...overviewPosition);
    }

    if (calm) {
      camera.position.copy(goal.current);
      camera.lookAt(look.current);
      animating.current = false;
      invalidate();
      return;
    }

    animating.current = true;
    invalidate();
  }, [calm, camera, focus, invalidate]);

  useFrame(() => {
    if (!animating.current) return;
    camera.position.lerp(goal.current, 0.18);
    camera.lookAt(look.current);
    if (camera.position.distanceTo(goal.current) < 0.02) {
      camera.position.copy(goal.current);
      camera.lookAt(look.current);
      animating.current = false;
      return;
    }
    invalidate();
  });

  return null;
}

function DistrictMesh({
  id,
  selected,
  onSelect,
}: {
  id: string;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const layout = districtLayouts[id];
  const geometry = useMemo(() => {
    const points = silhouettePoints(layout?.path ?? "");
    const shape = new Shape();
    points.forEach(([x, y], index) => {
      const flipped = -y;
      if (index === 0) shape.moveTo(x, flipped);
      else shape.lineTo(x, flipped);
    });
    const extruded = new ExtrudeGeometry(shape, {
      depth: 12,
      bevelEnabled: false,
    });
    extruded.computeVertexNormals();
    return extruded;
  }, [layout?.path]);
  const edges = useMemo(() => new EdgesGeometry(geometry), [geometry]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      edges.dispose();
    };
  }, [edges, geometry]);

  if (!layout) return null;
  const [x, y, z] = districtWorld(layout.x, layout.y);

  return (
    <group position={[x, y, selected ? z + 0.12 : z]} scale={DISTRICT_SCALE}>
      <mesh
        geometry={geometry}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(id);
        }}
      >
        <meshStandardMaterial
          color="#1d4e3a"
          roughness={0.72}
          metalness={0.04}
        />
      </mesh>
      <lineSegments geometry={edges} scale={selected ? 1.06 : 1}>
        <lineBasicMaterial color={selected ? "#f7f5f0" : "#d4cfc4"} />
      </lineSegments>
    </group>
  );
}

export type UniverseCanvasProps = {
  ids: readonly string[];
  selectedId: string;
  framedId: string | null;
  calm: boolean;
  onSelect: (id: string) => void;
  onContextLost: () => void;
};

export function UniverseCanvas({
  ids,
  selectedId,
  framedId,
  calm,
  onSelect,
  onContextLost,
}: UniverseCanvasProps) {
  const framed = framedId ? districtLayouts[framedId] : undefined;
  const focus = useMemo(
    () => (framed ? districtWorld(framed.x, framed.y) : null),
    [framed],
  );
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = frame.current?.querySelector("canvas");
    if (canvas) canvas.tabIndex = -1;
  }, []);

  return (
    <div
      ref={frame}
      className="aspect-[640/468] w-full bg-header"
      aria-hidden="true"
    >
      <Canvas
        className="h-full w-full"
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: overviewPosition, fov: 35 }}
        gl={{ antialias: true, powerPreference: "low-power" }}
      >
        <SceneGuards onLost={onContextLost} />
        <CameraRig focus={focus} calm={calm} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 6, 5]} intensity={1.15} />
        {ids.map((id) => (
          <DistrictMesh
            key={id}
            id={id}
            selected={id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </Canvas>
    </div>
  );
}
