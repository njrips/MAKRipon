"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  BufferGeometry,
  CircleGeometry,
  EdgesGeometry,
  ExtrudeGeometry,
  Fog,
  LineBasicMaterial,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Shape,
  Vector3,
} from "three";
import { MeshStandardNodeMaterial } from "three/webgpu";
import {
  abs,
  color,
  dot,
  mix,
  normalView,
  oneMinus,
  positionViewDirection,
  pow,
} from "three/tsl";
import {
  DISTRICT_SCALE,
  districtLayouts,
  districtWorld,
  silhouettePoints,
} from "@/components/content/districtGeometry";

const overviewPosition: [number, number, number] = [0, 1.4, 15];
const overviewLook: [number, number, number] = [0, 0.7, 0];
const lightHome = new Vector3(4, 6, 5);

function SceneGuards({ onLost }: { onLost: () => void }) {
  const renderer = useThree((state) => state.renderer);
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const setFrameloop = useThree((state) => state.setFrameloop);

  useEffect(() => {
    renderer.setClearColor("#141311");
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
    const previousLost = renderer.onDeviceLost.bind(renderer);
    // WebGPU reports device loss through this callback. There is no event to subscribe to.
    // eslint-disable-next-line react-hooks/immutability -- the renderer owns this hook
    renderer.onDeviceLost = (info) => {
      previousLost(info);
      onLost();
    };

    renderer.domElement.addEventListener("webglcontextlost", lost);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      renderer.onDeviceLost = previousLost;
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [camera, invalidate, onLost, renderer, setFrameloop]);

  return null;
}

function CameraRig({
  focus,
  calm,
  onArrive,
}: {
  focus: [number, number, number] | null;
  calm: boolean;
  onArrive: () => void;
}) {
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const goal = useRef(new Vector3(...overviewPosition));
  const look = useRef(new Vector3(...overviewLook));
  const animating = useRef(false);
  const arrive = useRef(onArrive);

  useEffect(() => {
    arrive.current = onArrive;
  }, [onArrive]);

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
      if (focus) arrive.current();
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
      if (focus) arrive.current();
      return;
    }
    invalidate();
  });

  return null;
}

function SelectionLight({
  focus,
  calm,
}: {
  focus: [number, number, number] | null;
  calm: boolean;
}) {
  const invalidate = useThree((state) => state.invalidate);
  const light = useRef<import("three").DirectionalLight>(null);
  const goal = useRef(lightHome.clone());
  const animating = useRef(false);

  useEffect(() => {
    if (focus) goal.current.set(focus[0] + 2, focus[1] + 4, focus[2] + 3);
    else goal.current.copy(lightHome);

    const current = light.current;
    if (!current) return;
    if (calm) {
      current.position.copy(goal.current);
      animating.current = false;
      invalidate();
      return;
    }
    animating.current = true;
    invalidate();
  }, [calm, focus, invalidate]);

  useFrame(() => {
    const current = light.current;
    if (!animating.current || !current) return;
    current.position.lerp(goal.current, 0.18);
    if (current.position.distanceTo(goal.current) < 0.02) {
      current.position.copy(goal.current);
      animating.current = false;
      return;
    }
    invalidate();
  });

  return <directionalLight ref={light} position={[4, 6, 5]} intensity={1.15} />;
}

function useSolid(selected: boolean) {
  const material = useMemo(() => {
    if (!selected) {
      return new MeshStandardMaterial({
        color: "#1d4e3a",
        roughness: 0.72,
        metalness: 0.04,
      });
    }
    const node = new MeshStandardNodeMaterial({
      color: "#1d4e3a",
      roughness: 0.55,
      metalness: 0.08,
    });
    const rim = pow(oneMinus(abs(dot(normalView, positionViewDirection))), 2.2);
    node.emissiveNode = mix(color("#14382c"), color("#f7f5f0"), rim);
    return node;
  }, [selected]);

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  return material;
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
  const material = useSolid(selected);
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
      bevelEnabled: true,
      bevelThickness: 2,
      bevelSize: 1,
      bevelSegments: 1,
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
        material={material}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(id);
        }}
      />
      <lineSegments geometry={edges} scale={selected ? 1.06 : 1}>
        <lineBasicMaterial color={selected ? "#f7f5f0" : "#d4cfc4"} />
      </lineSegments>
    </group>
  );
}

function ContactDisc({ id, selected }: { id: string; selected: boolean }) {
  const layout = districtLayouts[id];
  const geometry = useMemo(
    () => new CircleGeometry(selected ? 1.45 : 1.1, 24),
    [selected],
  );
  const material = useMemo(
    () => new MeshBasicMaterial({ color: "#0e0d0c" }),
    [],
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  if (!layout) return null;
  const [x, , z] = districtWorld(layout.x, layout.y);

  return (
    <mesh
      geometry={geometry}
      material={material}
      position={[x, -2.55, z]}
      rotation={[-Math.PI / 2, 0, 0]}
    />
  );
}

function CoreLinks({ ids }: { ids: readonly string[] }) {
  const geometry = useMemo(() => {
    const core = districtLayouts.core;
    if (!core) return null;
    const origin = new Vector3(...districtWorld(core.x, core.y));
    const points: Vector3[] = [];
    for (const id of ids) {
      if (id === "core") continue;
      const layout = districtLayouts[id];
      if (!layout) continue;
      points.push(
        origin.clone(),
        new Vector3(...districtWorld(layout.x, layout.y)),
      );
    }
    return new BufferGeometry().setFromPoints(points);
  }, [ids]);
  const material = useMemo(
    () =>
      new LineBasicMaterial({
        color: "#d4cfc4",
        transparent: true,
        opacity: 0.45,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      geometry?.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  if (!geometry) return null;
  return <lineSegments geometry={geometry} material={material} />;
}

function Ground() {
  const geometry = useMemo(() => new PlaneGeometry(20, 20), []);
  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#0e0d0c",
        roughness: 1,
        metalness: 0,
      }),
    [],
  );
  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return (
    <mesh
      geometry={geometry}
      material={material}
      position={[0, -2.6, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
    />
  );
}

export type UniverseCanvasProps = {
  ids: readonly string[];
  selectedId: string;
  framedId: string | null;
  calm: boolean;
  onSelect: (id: string) => void;
  onContextLost: () => void;
  onArrive: () => void;
};

export function UniverseCanvas({
  ids,
  selectedId,
  framedId,
  calm,
  onSelect,
  onContextLost,
  onArrive,
}: UniverseCanvasProps) {
  const framed = framedId ? districtLayouts[framedId] : undefined;
  const focus = useMemo(
    () => (framed ? districtWorld(framed.x, framed.y) : null),
    [framed],
  );
  const frame = useRef<HTMLDivElement>(null);
  const fog = useMemo(() => new Fog("#141311", 8, 22), []);

  useEffect(() => {
    const canvas = frame.current?.querySelector("canvas");
    if (canvas) canvas.tabIndex = -1;
  }, []);

  return (
    <div ref={frame} className="h-full w-full bg-header" aria-hidden="true">
      <Canvas
        className="h-full w-full"
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: overviewPosition, fov: 35 }}
        renderer={{ antialias: true }}
        scene={{ fog }}
      >
        <SceneGuards onLost={onContextLost} />
        <CameraRig focus={focus} calm={calm} onArrive={onArrive} />
        <ambientLight intensity={0.65} />
        <SelectionLight focus={focus} calm={calm} />
        <Ground />
        <CoreLinks ids={ids} />
        {ids.map((id) => (
          <ContactDisc
            key={`${id}-disc`}
            id={id}
            selected={id === selectedId}
          />
        ))}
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
