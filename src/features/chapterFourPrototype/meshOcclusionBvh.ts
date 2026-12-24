import * as THREE from 'three';

export interface MeshBvh {
  readonly bounds: Float32Array;
  readonly leftOrStart: Int32Array;
  readonly rightOrCount: Int32Array;
  readonly triIndices: Uint32Array;
  readonly verts: Float32Array;
  readonly nodeCount: number;
}

export interface MeshBvhEntry {
  readonly mesh: THREE.Mesh;
  readonly bvh: MeshBvh;
  readonly doubleSided: boolean;
  readonly frontSide: boolean;
  readonly backSide: boolean;
}

export interface MeshBvhRayHit {
  readonly mesh: THREE.Mesh;
  readonly distance: number;
}

const LEAF_TRIS = 16;
const bvhGeometryCache = new WeakMap<THREE.BufferGeometry, MeshBvh>();

// Pre-allocated scratch buffers for zero-allocation per-frame ray traversal
const INV_WORLD = new THREE.Matrix4();
const LOCAL_ORIG = new THREE.Vector3();
const LOCAL_END = new THREE.Vector3();
const LOCAL_DIR = new THREE.Vector3();
const WORLD_END = new THREE.Vector3();
const TRAVERSAL_STACK = new Int32Array(256);

function buildMeshBvh(geometry: THREE.BufferGeometry): MeshBvh {
  const posAttr = geometry.attributes.position;
  if (!posAttr) {
    return {
      bounds: new Float32Array(0),
      leftOrStart: new Int32Array(0),
      rightOrCount: new Int32Array(0),
      triIndices: new Uint32Array(0),
      verts: new Float32Array(0),
      nodeCount: 0,
    };
  }

  const idx = geometry.index;
  const triCount = idx ? Math.floor(idx.count / 3) : Math.floor(posAttr.count / 3);
  if (triCount <= 0) {
    return {
      bounds: new Float32Array(0),
      leftOrStart: new Int32Array(0),
      rightOrCount: new Int32Array(0),
      triIndices: new Uint32Array(0),
      verts: new Float32Array(0),
      nodeCount: 0,
    };
  }

  const triIndices = new Uint32Array(triCount);
  const triMinX = new Float32Array(triCount);
  const triMinY = new Float32Array(triCount);
  const triMinZ = new Float32Array(triCount);
  const triMaxX = new Float32Array(triCount);
  const triMaxY = new Float32Array(triCount);
  const triMaxZ = new Float32Array(triCount);
  const triCentX = new Float32Array(triCount);
  const triCentY = new Float32Array(triCount);
  const triCentZ = new Float32Array(triCount);
  const verts = new Float32Array(triCount * 9);

  for (let t = 0; t < triCount; t += 1) {
    triIndices[t] = t;
    const i0 = idx ? idx.getX(t * 3) : t * 3;
    const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;

    const x0 = posAttr.getX(i0);
    const y0 = posAttr.getY(i0);
    const z0 = posAttr.getZ(i0);
    const x1 = posAttr.getX(i1);
    const y1 = posAttr.getY(i1);
    const z1 = posAttr.getZ(i1);
    const x2 = posAttr.getX(i2);
    const y2 = posAttr.getY(i2);
    const z2 = posAttr.getZ(i2);

    const b = t * 9;
    verts[b] = x0;
    verts[b + 1] = y0;
    verts[b + 2] = z0;
    verts[b + 3] = x1;
    verts[b + 4] = y1;
    verts[b + 5] = z1;
    verts[b + 6] = x2;
    verts[b + 7] = y2;
    verts[b + 8] = z2;

    const mnx = x0 < x1 ? (x0 < x2 ? x0 : x2) : x1 < x2 ? x1 : x2;
    const mny = y0 < y1 ? (y0 < y2 ? y0 : y2) : y1 < y2 ? y1 : y2;
    const mnz = z0 < z1 ? (z0 < z2 ? z0 : z2) : z1 < z2 ? z1 : z2;
    const mxx = x0 > x1 ? (x0 > x2 ? x0 : x2) : x1 > x2 ? x1 : x2;
    const mxy = y0 > y1 ? (y0 > y2 ? y0 : y2) : y1 > y2 ? y1 : y2;
    const mxz = z0 > z1 ? (z0 > z2 ? z0 : z2) : z1 > z2 ? z1 : z2;

    triMinX[t] = mnx;
    triMinY[t] = mny;
    triMinZ[t] = mnz;
    triMaxX[t] = mxx;
    triMaxY[t] = mxy;
    triMaxZ[t] = mxz;
    triCentX[t] = (mnx + mxx) * 0.5;
    triCentY[t] = (mny + mxy) * 0.5;
    triCentZ[t] = (mnz + mxz) * 0.5;
  }

  const maxNodes = Math.max(1, triCount * 2);
  const bounds = new Float32Array(maxNodes * 6);
  const leftOrStart = new Int32Array(maxNodes);
  const rightOrCount = new Int32Array(maxNodes);
  let nodeCount = 0;

  const buildNode = (start: number, count: number): number => {
    const ni = nodeCount++;
    let mnx = Infinity;
    let mny = Infinity;
    let mnz = Infinity;
    let mxx = -Infinity;
    let mxy = -Infinity;
    let mxz = -Infinity;
    let cmnx = Infinity;
    let cmny = Infinity;
    let cmnz = Infinity;
    let cmxx = -Infinity;
    let cmxy = -Infinity;
    let cmxz = -Infinity;

    for (let i = start; i < start + count; i += 1) {
      const t = triIndices[i];
      if (triMinX[t] < mnx) mnx = triMinX[t];
      if (triMinY[t] < mny) mny = triMinY[t];
      if (triMinZ[t] < mnz) mnz = triMinZ[t];
      if (triMaxX[t] > mxx) mxx = triMaxX[t];
      if (triMaxY[t] > mxy) mxy = triMaxY[t];
      if (triMaxZ[t] > mxz) mxz = triMaxZ[t];

      if (triCentX[t] < cmnx) cmnx = triCentX[t];
      if (triCentY[t] < cmny) cmny = triCentY[t];
      if (triCentZ[t] < cmnz) cmnz = triCentZ[t];
      if (triCentX[t] > cmxx) cmxx = triCentX[t];
      if (triCentY[t] > cmxy) cmxy = triCentY[t];
      if (triCentZ[t] > cmxz) cmxz = triCentZ[t];
    }

    const bi = ni * 6;
    bounds[bi] = mnx;
    bounds[bi + 1] = mny;
    bounds[bi + 2] = mnz;
    bounds[bi + 3] = mxx;
    bounds[bi + 4] = mxy;
    bounds[bi + 5] = mxz;

    if (count <= LEAF_TRIS) {
      leftOrStart[ni] = start;
      rightOrCount[ni] = -count;
      return ni;
    }

    const ex = cmxx - cmnx;
    const ey = cmxy - cmny;
    const ez = cmxz - cmnz;
    const cent = ex >= ey && ex >= ez ? triCentX : ey >= ez ? triCentY : triCentZ;
    const mid =
      ex >= ey && ex >= ez
        ? (cmnx + cmxx) * 0.5
        : ey >= ez
          ? (cmny + cmxy) * 0.5
          : (cmnz + cmxz) * 0.5;

    let i = start;
    let j = start + count - 1;
    while (i <= j) {
      if (cent[triIndices[i]] < mid) {
        i += 1;
      } else {
        const tmp = triIndices[i];
        triIndices[i] = triIndices[j];
        triIndices[j] = tmp;
        j -= 1;
      }
    }

    let leftCount = i - start;
    if (leftCount === 0 || leftCount === count) {
      leftCount = count >> 1;
    }

    const leftChild = buildNode(start, leftCount);
    const rightChild = buildNode(start + leftCount, count - leftCount);
    leftOrStart[ni] = leftChild;
    rightOrCount[ni] = rightChild;
    return ni;
  };

  buildNode(0, triCount);

  return {
    bounds: bounds.subarray(0, nodeCount * 6),
    leftOrStart: leftOrStart.subarray(0, nodeCount),
    rightOrCount: rightOrCount.subarray(0, nodeCount),
    triIndices,
    verts,
    nodeCount,
  };
}

export function getOrBuildMeshBvhEntry(mesh: THREE.Mesh): MeshBvhEntry {
  let bvh = bvhGeometryCache.get(mesh.geometry);
  if (!bvh) {
    bvh = buildMeshBvh(mesh.geometry);
    bvhGeometryCache.set(mesh.geometry, bvh);
  }
  const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
  const side = mat?.side ?? THREE.DoubleSide;
  return {
    mesh,
    bvh,
    doubleSided: side === THREE.DoubleSide,
    frontSide: side === THREE.FrontSide,
    backSide: side === THREE.BackSide,
  };
}

function raycastSingleBvh(
  bvh: MeshBvh,
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  minT: number,
  maxT: number,
  doubleSided: boolean,
  frontSide: boolean,
  backSide: boolean,
): number {
  if (bvh.nodeCount === 0) {
    return Infinity;
  }

  const invX = Math.abs(dx) > 1e-12 ? 1 / dx : dx >= 0 ? 1e12 : -1e12;
  const invY = Math.abs(dy) > 1e-12 ? 1 / dy : dy >= 0 ? 1e12 : -1e12;
  const invZ = Math.abs(dz) > 1e-12 ? 1 / dz : dz >= 0 ? 1e12 : -1e12;
  const { bounds, leftOrStart, rightOrCount, triIndices, verts } = bvh;

  let bestT = maxT;
  let sp = 0;
  TRAVERSAL_STACK[sp++] = 0;

  while (sp > 0) {
    const ni = TRAVERSAL_STACK[--sp];
    const bi = ni * 6;

    let t1 = (bounds[bi] - ox) * invX;
    let t2 = (bounds[bi + 3] - ox) * invX;
    let tmin = t1 < t2 ? t1 : t2;
    let tmax = t1 > t2 ? t1 : t2;

    t1 = (bounds[bi + 1] - oy) * invY;
    t2 = (bounds[bi + 4] - oy) * invY;
    const tymin = t1 < t2 ? t1 : t2;
    const tymax = t1 > t2 ? t1 : t2;
    if (tmin > tymax || tymin > tmax) continue;
    if (tymin > tmin) tmin = tymin;
    if (tymax < tmax) tmax = tymax;

    t1 = (bounds[bi + 2] - oz) * invZ;
    t2 = (bounds[bi + 5] - oz) * invZ;
    const tzmin = t1 < t2 ? t1 : t2;
    const tzmax = t1 > t2 ? t1 : t2;
    if (tmin > tzmax || tzmin > tmax) continue;
    if (tzmin > tmin) tmin = tzmin;
    if (tzmax < tmax) tmax = tzmax;

    if (tmax < minT || tmin > bestT) continue;

    const rc = rightOrCount[ni];
    if (rc < 0) {
      const start = leftOrStart[ni];
      const end = start - rc;
      for (let k = start; k < end; k += 1) {
        const b = triIndices[k] * 9;
        const ax = verts[b];
        const ay = verts[b + 1];
        const az = verts[b + 2];
        const e1x = verts[b + 3] - ax;
        const e1y = verts[b + 4] - ay;
        const e1z = verts[b + 5] - az;
        const e2x = verts[b + 6] - ax;
        const e2y = verts[b + 7] - ay;
        const e2z = verts[b + 8] - az;

        const px = dy * e2z - dz * e2y;
        const py = dz * e2x - dx * e2z;
        const pz = dx * e2y - dy * e2x;
        const det = e1x * px + e1y * py + e1z * pz;

        if (doubleSided) {
          if (det > -1e-8 && det < 1e-8) continue;
        } else if (frontSide) {
          if (det < 1e-8) continue;
        } else if (backSide) {
          if (det > -1e-8) continue;
        }

        const invDet = 1 / det;
        const tx = ox - ax;
        const ty = oy - ay;
        const tz = oz - az;
        const u = (tx * px + ty * py + tz * pz) * invDet;
        if (u < 0 || u > 1) continue;

        const qx = ty * e1z - tz * e1y;
        const qy = tz * e1x - tx * e1z;
        const qz = tx * e1y - ty * e1x;
        const v = (dx * qx + dy * qy + dz * qz) * invDet;
        if (v < 0 || u + v > 1) continue;

        const t = (e2x * qx + e2y * qy + e2z * qz) * invDet;
        if (t >= minT && t < bestT) {
          bestT = t;
        }
      }
    } else if (sp + 2 <= TRAVERSAL_STACK.length) {
      TRAVERSAL_STACK[sp++] = leftOrStart[ni];
      TRAVERSAL_STACK[sp++] = rc;
    }
  }

  return bestT < maxT ? bestT : Infinity;
}

export function raycastMeshesClosestHitBvh(
  entries: readonly MeshBvhEntry[],
  rayOrigin: THREE.Vector3,
  rayDir: THREE.Vector3,
  minWorldDist: number,
  maxWorldDist: number,
): MeshBvhRayHit | null {
  let bestWorldDist = maxWorldDist;
  let bestMesh: THREE.Mesh | null = null;

  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i];
    const { mesh, bvh, doubleSided, frontSide, backSide } = entry;
    if (bvh.nodeCount === 0) {
      continue;
    }

    INV_WORLD.copy(mesh.matrixWorld).invert();
    WORLD_END.copy(rayOrigin).addScaledVector(rayDir, bestWorldDist);
    LOCAL_ORIG.copy(rayOrigin).applyMatrix4(INV_WORLD);
    LOCAL_END.copy(WORLD_END).applyMatrix4(INV_WORLD);
    LOCAL_DIR.subVectors(LOCAL_END, LOCAL_ORIG);

    const localSpan = LOCAL_DIR.length();
    if (localSpan < 1e-6) {
      continue;
    }
    LOCAL_DIR.multiplyScalar(1 / localSpan);

    const localMinT = (minWorldDist / bestWorldDist) * localSpan;
    // Flip winding check if determinant of world matrix is negative
    const flipWinding = !doubleSided && mesh.matrixWorld.determinant() < 0;
    const hitLocalT = raycastSingleBvh(
      bvh,
      LOCAL_ORIG.x,
      LOCAL_ORIG.y,
      LOCAL_ORIG.z,
      LOCAL_DIR.x,
      LOCAL_DIR.y,
      LOCAL_DIR.z,
      localMinT,
      localSpan,
      doubleSided,
      flipWinding ? backSide : frontSide,
      flipWinding ? frontSide : backSide,
    );

    if (hitLocalT < localSpan) {
      const worldHitDist = (hitLocalT / localSpan) * bestWorldDist;
      if (worldHitDist >= minWorldDist && worldHitDist < bestWorldDist) {
        bestWorldDist = worldHitDist;
        bestMesh = mesh;
      }
    }
  }

  return bestMesh ? { mesh: bestMesh, distance: bestWorldDist } : null;
}
