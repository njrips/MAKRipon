/** Distinct silhouettes. Shape alone identifies a district; color is secondary. */
export const DISTRICT_SCALE = 0.02;

export const districtLayouts: Record<
  string,
  {
    x: number;
    y: number;
    path: string;
  }
> = {
  core: {
    x: 320,
    y: 200,
    path: "M0,-42 L36,-21 L36,21 L0,42 L-36,21 L-36,-21 Z",
  },
  systems: {
    x: 320,
    y: 58,
    path: "M-48,-28 H48 V28 H-48 Z",
  },
  product: {
    x: 500,
    y: 130,
    path: "M0,-40 L44,32 H-44 Z",
  },
  commerce: {
    x: 500,
    y: 270,
    path: "M0,-36 L34,0 L0,36 L-34,0 Z",
  },
  automation: {
    x: 140,
    y: 270,
    path: "M-40,-30 L40,-30 L24,30 H-24 Z",
  },
  leadership: {
    x: 140,
    y: 130,
    path: "M0,-38 L28,-12 L18,34 H-18 L-28,-12 Z",
  },
};

/** Map a district center from the SVG view into the shared scene. */
export function districtWorld(x: number, y: number): [number, number, number] {
  return [(x - 320) * DISTRICT_SCALE, (200 - y) * DISTRICT_SCALE, 0];
}

/**
 * Points for the published silhouette paths (M, L, H, V, Z only).
 * The SVG map and the extruded meshes both start from these points.
 */
export function silhouettePoints(path: string): Array<[number, number]> {
  const points: Array<[number, number]> = [];
  let cursor: [number, number] = [0, 0];
  const tokens = path.replace(/,/g, " ").match(/[MLHVZ]|-?\d*\.?\d+/gi) ?? [];
  let index = 0;

  const read = () => {
    const value = Number(tokens[index]);
    index += 1;
    return value;
  };

  while (index < tokens.length) {
    const command = tokens[index];
    if (!command || !/[MLHVZ]/i.test(command)) break;
    index += 1;
    if (command === "M" || command === "L") {
      cursor = [read(), read()];
      points.push(cursor);
    } else if (command === "H") {
      cursor = [read(), cursor[1]];
      points.push(cursor);
    } else if (command === "V") {
      cursor = [cursor[0], read()];
      points.push(cursor);
    }
  }

  return points;
}
