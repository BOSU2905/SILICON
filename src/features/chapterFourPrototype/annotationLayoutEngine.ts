import type {
  AnnotationZoneId,
  HardwareAnnotation,
  ProjectedAnnotationPoint,
  ProjectedProductBounds,
  ScreenRect,
} from './annotationTypes';

export interface Rect2D {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly width: number;
  readonly height: number;
}

export type OrthogonalRouteType = 'horizontal' | 'orthogonal-L' | 'orthogonal-Z';

export interface ComputedAnnotationLayout {
  readonly id: string;
  readonly zone: AnnotationZoneId;
  readonly align: 'left' | 'right';
  readonly routeType: OrthogonalRouteType;
  readonly polylinePoints: readonly (readonly [number, number])[];
  readonly labelLeft: number;
  readonly labelTop: number;
  readonly labelRect: Rect2D;
}

export interface AnnotationLayoutInput {
  readonly annotations: readonly HardwareAnnotation[];
  readonly points: readonly ProjectedAnnotationPoint[];
  readonly productBounds: ProjectedProductBounds | null;
  readonly viewport: { readonly width: number; readonly height: number };
  readonly uiExclusions: readonly Rect2D[];
  readonly labelSizes: ReadonlyMap<string, { readonly width: number; readonly height: number }>;
  readonly previousZones: ReadonlyMap<string, AnnotationZoneId>;
  readonly activeId: string | null;
}

const DEFAULT_LABEL_WIDTH = 256;
const DEFAULT_LABEL_HEIGHT = 104;
const VIEWPORT_PAD_X = 36;
const VIEWPORT_PAD_TOP = 32;
const VIEWPORT_PAD_BOTTOM = 42;
const PRODUCT_PAD_X = 42;
const PRODUCT_PAD_Y = 30;
const LABEL_SEPARATION = 20;
const PIN_RADIUS = 20;
const LABEL_ATTACH_GAP = 14;
const TITLE_ATTACH_OFFSET_Y = 10;
const MIN_ELBOW_STEP = 28;
const HYSTERESIS_BONUS = 420;

export function makeRect(left: number, top: number, width: number, height: number): Rect2D {
  const safeW = Math.max(0, width);
  const safeH = Math.max(0, height);
  return {
    left,
    top,
    right: left + safeW,
    bottom: top + safeH,
    width: safeW,
    height: safeH,
  };
}

export function padRect(rect: Rect2D, padX: number, padY = padX): Rect2D {
  return makeRect(
    rect.left - padX,
    rect.top - padY,
    rect.width + padX * 2,
    rect.height + padY * 2,
  );
}

function rectIntersectionArea(a: Rect2D, b: ScreenRect): number {
  const ix = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  if (ix <= 0) {
    return 0;
  }
  const iy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  return ix * iy;
}

function rectsOverlap(a: Rect2D, b: Rect2D, gap = 0): boolean {
  return (
    a.left < b.right + gap &&
    a.right + gap > b.left &&
    a.top < b.bottom + gap &&
    a.bottom + gap > b.top
  );
}

function clampToViewport(
  left: number,
  top: number,
  width: number,
  height: number,
  vw: number,
  vh: number,
): Rect2D {
  const maxLeft = Math.max(VIEWPORT_PAD_X, vw - VIEWPORT_PAD_X - width);
  const maxTop = Math.max(VIEWPORT_PAD_TOP, vh - VIEWPORT_PAD_BOTTOM - height);
  const clampedLeft = Math.max(VIEWPORT_PAD_X, Math.min(maxLeft, left));
  const clampedTop = Math.max(VIEWPORT_PAD_TOP, Math.min(maxTop, top));
  return makeRect(clampedLeft, clampedTop, width, height);
}

function getEffectiveProductBounds(
  productBounds: ProjectedProductBounds | null,
  vw: number,
  vh: number,
): ProjectedProductBounds {
  if (productBounds) {
    return productBounds;
  }
  const left = Math.round(vw * 0.26);
  const top = Math.round(vh * 0.26);
  const right = Math.round(vw * 0.74);
  const bottom = Math.round(vh * 0.74);
  const width = Math.max(1, right - left);
  const height = Math.max(1, bottom - top);
  const rect: ScreenRect = { left, top, right, bottom, width, height };
  return {
    ...rect,
    centerX: Math.round(left + width * 0.5),
    centerY: Math.round(top + height * 0.5),
    meshRects: [rect],
  };
}

function localVerticalBandForSpan(
  spanLeft: number,
  spanRight: number,
  prod: ProjectedProductBounds,
): { top: number; bottom: number } {
  let localTop = Infinity;
  let localBottom = -Infinity;
  const rects = prod.meshRects.length > 0 ? prod.meshRects : [prod];

  for (let i = 0; i < rects.length; i += 1) {
    const r = rects[i];
    if (r.right >= spanLeft - 18 && r.left <= spanRight + 18) {
      if (r.top < localTop) localTop = r.top;
      if (r.bottom > localBottom) localBottom = r.bottom;
    }
  }

  if (!Number.isFinite(localTop)) {
    return { top: prod.top, bottom: prod.bottom };
  }
  return { top: localTop, bottom: localBottom };
}

function computeProductOverlapScore(rect: Rect2D, prod: ProjectedProductBounds): number {
  const rects = prod.meshRects.length > 0 ? prod.meshRects : [prod];
  const rectArea = Math.max(1, rect.width * rect.height);
  let overlapSum = 0;
  for (let i = 0; i < rects.length; i += 1) {
    overlapSum += rectIntersectionArea(rect, rects[i]);
  }
  const effectiveArea = Math.min(rectArea, overlapSum);
  const fraction = effectiveArea / rectArea;
  return effectiveArea * 0.16 + fraction * 6800;
}

/**
 * Exact orthogonal segment intersection length against an axis-aligned rectangle.
 */
function orthogonalSegmentRectOverlap(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  rect: ScreenRect,
): number {
  if (Math.abs(y1 - y2) < 0.5) {
    // Horizontal segment
    if (y1 < rect.top || y1 > rect.bottom) {
      return 0;
    }
    const minX = Math.min(x1, x2);
    const maxX = Math.max(x1, x2);
    return Math.max(0, Math.min(maxX, rect.right) - Math.max(minX, rect.left));
  }
  // Vertical segment
  if (x1 < rect.left || x1 > rect.right) {
    return 0;
  }
  const minY = Math.min(y1, y2);
  const maxY = Math.max(y1, y2);
  return Math.max(0, Math.min(maxY, rect.bottom) - Math.max(minY, rect.top));
}

function pointNearOrthogonalSegment(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  radius: number,
): boolean {
  const minX = Math.min(x1, x2) - radius;
  const maxX = Math.max(x1, x2) + radius;
  const minY = Math.min(y1, y2) - radius;
  const maxY = Math.max(y1, y2) + radius;
  return px >= minX && px <= maxX && py >= minY && py <= maxY;
}

interface CandidateRouteResult {
  readonly routeType: OrthogonalRouteType;
  readonly polylinePoints: readonly (readonly [number, number])[];
  readonly score: number;
  readonly totalLength: number;
  readonly productCrossingLen: number;
}

function evaluateOrthogonalPolyline(
  pts: readonly (readonly [number, number])[],
  routeType: OrthogonalRouteType,
  selfId: string,
  prod: ProjectedProductBounds,
  otherLabels: readonly { readonly id: string; readonly rect: Rect2D }[],
  allVisiblePins: readonly ProjectedAnnotationPoint[],
  uiExclusions: readonly Rect2D[],
  turnPenalty: number,
): CandidateRouteResult {
  let totalLength = 0;
  let productCrossingLen = 0;
  let labelCrossings = 0;
  let uiCrossings = 0;
  let pinCrossings = 0;

  const prodRects = prod.meshRects.length > 0 ? prod.meshRects : [prod];

  for (let s = 0; s < pts.length - 1; s += 1) {
    const [x1, y1] = pts[s];
    const [x2, y2] = pts[s + 1];
    const segLen = Math.abs(x2 - x1) + Math.abs(y2 - y1);
    totalLength += segLen;

    let maxProdSegOverlap = 0;
    for (let m = 0; m < prodRects.length; m += 1) {
      const ov = orthogonalSegmentRectOverlap(x1, y1, x2, y2, prodRects[m]);
      if (ov > maxProdSegOverlap) {
        maxProdSegOverlap = ov;
      }
    }
    productCrossingLen += maxProdSegOverlap;

    for (let l = 0; l < otherLabels.length; l += 1) {
      if (otherLabels[l].id === selfId) {
        continue;
      }
      if (orthogonalSegmentRectOverlap(x1, y1, x2, y2, padRect(otherLabels[l].rect, 10, 8)) > 0) {
        labelCrossings += 1;
      }
    }

    for (let u = 0; u < uiExclusions.length; u += 1) {
      if (orthogonalSegmentRectOverlap(x1, y1, x2, y2, uiExclusions[u]) > 0) {
        uiCrossings += 1;
      }
    }

    for (let p = 0; p < allVisiblePins.length; p += 1) {
      const pin = allVisiblePins[p];
      if (!pin.visible || pin.id === selfId) {
        continue;
      }
      // Do not penalize tiny terminal pixels near the origin anchor; check mid-segments
      if (pointNearOrthogonalSegment(pin.x, pin.y, x1, y1, x2, y2, 16)) {
        pinCrossings += 1;
      }
    }
  }

  const score =
    totalLength * 1.15 +
    productCrossingLen * 4.2 +
    labelCrossings * 3400 +
    uiCrossings * 4200 +
    pinCrossings * 450 +
    turnPenalty;

  return {
    routeType,
    polylinePoints: pts,
    score,
    totalLength,
    productCrossingLen,
  };
}

/**
 * Generates strictly orthogonal (0° / 90°) candidate connector routes between
 * a 3D anchor dot `(px, py)` and a label heading attachment point `(endX, endY)`.
 */
function buildBestOrthogonalRoute(
  selfId: string,
  px: number,
  py: number,
  labelRect: Rect2D,
  align: 'left' | 'right',
  prod: ProjectedProductBounds,
  otherLabels: readonly { readonly id: string; readonly rect: Rect2D }[],
  allVisiblePins: readonly ProjectedAnnotationPoint[],
  uiExclusions: readonly Rect2D[],
  vw: number,
): CandidateRouteResult {
  const dir = align === 'right' ? 1 : -1;
  const endX = align === 'right' ? labelRect.left - LABEL_ATTACH_GAP : labelRect.right + LABEL_ATTACH_GAP;
  const endY = labelRect.top + TITLE_ATTACH_OFFSET_Y;

  const candidates: CandidateRouteResult[] = [];
  const dx = endX - px;
  const dy = endY - py;
  const forwardOk = dir > 0 ? dx >= MIN_ELBOW_STEP : dx <= -MIN_ELBOW_STEP;

  // Candidate A: Pure single-segment horizontal rule when nearly co-linear & unobstructed
  if (Math.abs(dy) <= 6 && (dir > 0 ? dx >= 20 : dx <= -20)) {
    candidates.push(
      evaluateOrthogonalPolyline(
        [
          [px, py],
          [endX, py],
        ],
        'horizontal',
        selfId,
        prod,
        otherLabels,
        allVisiblePins,
        uiExclusions,
        0,
      ),
    );
  }

  // Candidate B: Controlled 2-segment L (Vertical departure -> single 90° elbow -> Horizontal termination)
  if (Math.abs(dx) >= 24 && Math.abs(dy) >= 12 && forwardOk) {
    candidates.push(
      evaluateOrthogonalPolyline(
        [
          [px, py],
          [px, endY],
          [endX, endY],
        ],
        'orthogonal-L',
        selfId,
        prod,
        otherLabels,
        allVisiblePins,
        uiExclusions,
        10,
      ),
    );
  }

  // Candidate C1: Clean 3-segment Z (Horizontal departure -> 90° vertical turn -> Horizontal termination)
  // Spine splits corridor cleanly when label lies on the expected outward side
  if (forwardOk && Math.abs(dy) >= 12) {
    const midKneeX = px + dx * 0.42;
    const clampedKneeX =
      dir > 0
        ? Math.min(endX - 24, Math.max(px + 22, midKneeX))
        : Math.max(endX + 24, Math.min(px - 22, midKneeX));

    candidates.push(
      evaluateOrthogonalPolyline(
        [
          [px, py],
          [clampedKneeX, py],
          [clampedKneeX, endY],
          [endX, endY],
        ],
        'orthogonal-Z',
        selfId,
        prod,
        otherLabels,
        allVisiblePins,
        uiExclusions,
        45,
      ),
    );

    // Candidate C2: Corridor-hugging Z just outside the product flank edge (keeps vertical line off hardware)
    const flankKneeX =
      dir > 0
        ? Math.min(endX - 22, Math.max(px + 24, prod.right + 18))
        : Math.max(endX + 22, Math.min(px - 24, prod.left - 18));

    if (Math.abs(flankKneeX - clampedKneeX) > 12) {
      candidates.push(
        evaluateOrthogonalPolyline(
          [
            [px, py],
            [flankKneeX, py],
            [flankKneeX, endY],
            [endX, endY],
          ],
          'orthogonal-Z',
          selfId,
          prod,
          otherLabels,
          allVisiblePins,
          uiExclusions,
          48,
        ),
      );
    }
  }

  // Candidate D: Outward-stepped orthogonal route when anchor sits horizontally close to or past endX
  if (!forwardOk || candidates.length === 0) {
    const safeShelfX =
      dir > 0
        ? Math.max(VIEWPORT_PAD_X, Math.min(endX - 28, px - 28))
        : Math.min(vw - VIEWPORT_PAD_X, Math.max(endX + 28, px + 28));

    candidates.push(
      evaluateOrthogonalPolyline(
        Math.abs(px - safeShelfX) < 4
          ? [
              [px, py],
              [px, endY],
              [endX, endY],
            ]
          : [
              [px, py],
              [safeShelfX, py],
              [safeShelfX, endY],
              [endX, endY],
            ],
        Math.abs(px - safeShelfX) < 4 ? 'orthogonal-L' : 'orthogonal-Z',
        selfId,
        prod,
        otherLabels,
        allVisiblePins,
        uiExclusions,
        70,
      ),
    );
  }

  candidates.sort((a, b) => a.score - b.score);
  return candidates[0];
}

interface ZoneCandidate {
  readonly zone: AnnotationZoneId;
  readonly align: 'left' | 'right';
  readonly rect: Rect2D;
}

function generateZoneCandidates(
  px: number,
  py: number,
  lw: number,
  lh: number,
  prod: ProjectedProductBounds,
  vw: number,
  vh: number,
  headerRightEdge: number,
): readonly ZoneCandidate[] {
  const candidates: ZoneCandidate[] = [];

  // 1. middle-left: Open negative space directly left of the product silhouette
  {
    const idealLeft = Math.min(prod.left - PRODUCT_PAD_X - lw, px - MIN_ELBOW_STEP - LABEL_ATTACH_GAP - lw);
    const idealTop = py - TITLE_ATTACH_OFFSET_Y;
    candidates.push({
      zone: 'middle-left',
      align: 'left',
      rect: clampToViewport(idealLeft, idealTop, lw, lh, vw, vh),
    });
  }

  // 2. middle-right: Open negative space directly right of the product silhouette
  {
    const idealLeft = Math.max(prod.right + PRODUCT_PAD_X, px + MIN_ELBOW_STEP + LABEL_ATTACH_GAP);
    const idealTop = py - TITLE_ATTACH_OFFSET_Y;
    candidates.push({
      zone: 'middle-right',
      align: 'right',
      rect: clampToViewport(idealLeft, idealTop, lw, lh, vw, vh),
    });
  }

  // 3. upper-left: Open negative space above left half of product (clear of persistent header)
  {
    const leftFlushX = Math.max(VIEWPORT_PAD_X, Math.min(px - 36 - lw, prod.centerX - 24 - lw));
    const band = localVerticalBandForSpan(leftFlushX, leftFlushX + lw, prod);
    const idealTop = band.top - PRODUCT_PAD_Y - lh;
    candidates.push({
      zone: 'upper-left',
      align: 'left',
      rect: clampToViewport(leftFlushX, idealTop, lw, lh, vw, vh),
    });

    // Alternate upper-left corridor just right of header block when far upper-left is occupied
    const rightOfHeaderX = Math.max(headerRightEdge + 26, Math.min(px + 28, prod.centerX - lw * 0.4));
    const altBand = localVerticalBandForSpan(rightOfHeaderX, rightOfHeaderX + lw, prod);
    candidates.push({
      zone: 'upper-left',
      align: 'right',
      rect: clampToViewport(rightOfHeaderX, altBand.top - PRODUCT_PAD_Y - lh, lw, lh, vw, vh),
    });
  }

  // 4. upper-right: Open negative space above right half of product
  {
    const idealLeft = Math.max(px + 32, prod.centerX - 20);
    const band = localVerticalBandForSpan(idealLeft, idealLeft + lw, prod);
    const idealTop = band.top - PRODUCT_PAD_Y - lh;
    candidates.push({
      zone: 'upper-right',
      align: 'right',
      rect: clampToViewport(idealLeft, idealTop, lw, lh, vw, vh),
    });
  }

  // 5. lower-left: Open negative space below left half of product
  {
    const idealLeft = Math.min(px - 32 - lw, prod.centerX - 20 - lw);
    const band = localVerticalBandForSpan(Math.max(VIEWPORT_PAD_X, idealLeft), Math.max(VIEWPORT_PAD_X, idealLeft) + lw, prod);
    const idealTop = band.bottom + PRODUCT_PAD_Y;
    candidates.push({
      zone: 'lower-left',
      align: 'left',
      rect: clampToViewport(idealLeft, idealTop, lw, lh, vw, vh),
    });
  }

  // 6. lower-right: Open negative space below right half of product
  {
    const idealLeft = Math.max(px + 32, prod.centerX - 20);
    const band = localVerticalBandForSpan(idealLeft, idealLeft + lw, prod);
    const idealTop = band.bottom + PRODUCT_PAD_Y;
    candidates.push({
      zone: 'lower-right',
      align: 'right',
      rect: clampToViewport(idealLeft, idealTop, lw, lh, vw, vh),
    });
  }

  return candidates;
}

/**
 * Generates collision-free nudge variants when an initial candidate overlaps already-placed labels.
 */
function expandCollisionNudges(
  base: ZoneCandidate,
  placed: readonly { readonly id: string; readonly rect: Rect2D }[],
  vw: number,
  vh: number,
): readonly ZoneCandidate[] {
  const variants: ZoneCandidate[] = [base];
  const isVerticalCol = base.zone === 'middle-left' || base.zone === 'middle-right';

  for (let i = 0; i < placed.length; i += 1) {
    const other = placed[i].rect;
    if (!rectsOverlap(base.rect, other, LABEL_SEPARATION)) {
      continue;
    }

    if (isVerticalCol) {
      // Slide neatly above or below the blocking label
      const upTop = other.top - LABEL_SEPARATION - base.rect.height;
      const downTop = other.bottom + LABEL_SEPARATION;
      variants.push({
        ...base,
        rect: clampToViewport(base.rect.left, upTop, base.rect.width, base.rect.height, vw, vh),
      });
      variants.push({
        ...base,
        rect: clampToViewport(base.rect.left, downTop, base.rect.width, base.rect.height, vw, vh),
      });
    } else {
      // Slide neatly left or right along the top/bottom negative-space band
      const shiftLeftX = other.left - LABEL_SEPARATION - base.rect.width;
      const shiftRightX = other.right + LABEL_SEPARATION;
      variants.push({
        ...base,
        rect: clampToViewport(shiftLeftX, base.rect.top, base.rect.width, base.rect.height, vw, vh),
      });
      variants.push({
        ...base,
        rect: clampToViewport(shiftRightX, base.rect.top, base.rect.width, base.rect.height, vw, vh),
      });
    }
  }

  return variants;
}

/**
 * Computes coordinated negative-space label placement and strict 90° orthogonal
 * connector routing across all visible annotations for any camera pose and viewport size.
 */
export function computeAnnotationLayouts(
  input: AnnotationLayoutInput,
): Map<string, ComputedAnnotationLayout> {
  const {
    annotations,
    points,
    productBounds,
    viewport,
    uiExclusions,
    labelSizes,
    previousZones,
    activeId,
  } = input;

  const vw = Math.max(viewport.width, 640);
  const vh = Math.max(viewport.height, 480);
  const prod = getEffectiveProductBounds(productBounds, vw, vh);

  const headerRightEdge = uiExclusions.reduce((acc, r) => {
    if (r.left < vw * 0.5 && r.top < vh * 0.45) {
      return Math.max(acc, r.right);
    }
    return acc;
  }, 0);

  const pointMap = new Map<string, ProjectedAnnotationPoint>();
  for (let i = 0; i < points.length; i += 1) {
    pointMap.set(points[i].id, points[i]);
  }

  // Place active (hovered/pinned) annotation first, then outside-in for stable deterministic spread
  const ordered = annotations
    .filter((ann) => pointMap.get(ann.id)?.visible)
    .slice()
    .sort((a, b) => {
      if (a.id === activeId) return -1;
      if (b.id === activeId) return 1;
      const pa = pointMap.get(a.id);
      const pb = pointMap.get(b.id);
      if (!pa || !pb) return 0;
      const distA = Math.hypot(pa.x - prod.centerX, pa.y - prod.centerY);
      const distB = Math.hypot(pb.x - prod.centerX, pb.y - prod.centerY);
      if (Math.abs(distB - distA) > 4) {
        return distB - distA;
      }
      return pa.y - pb.y || pa.x - pb.x;
    });

  const placedDrafts: Array<{
    readonly ann: HardwareAnnotation;
    readonly pt: ProjectedAnnotationPoint;
    readonly zone: AnnotationZoneId;
    readonly align: 'left' | 'right';
    readonly rect: Rect2D;
  }> = [];

  const placedRectList: Array<{ readonly id: string; readonly rect: Rect2D }> = [];

  for (let i = 0; i < ordered.length; i += 1) {
    const ann = ordered[i];
    const pt = pointMap.get(ann.id);
    if (!pt) {
      continue;
    }

    const measured = labelSizes.get(ann.id);
    const lw = Math.min(measured?.width || DEFAULT_LABEL_WIDTH, Math.max(180, vw * 0.28));
    const lh = measured?.height || DEFAULT_LABEL_HEIGHT;

    const baseCandidates = generateZoneCandidates(
      pt.x,
      pt.y,
      lw,
      lh,
      prod,
      vw,
      vh,
      headerRightEdge,
    );

    const expanded: ZoneCandidate[] = [];
    for (let c = 0; c < baseCandidates.length; c += 1) {
      const variants = expandCollisionNudges(baseCandidates[c], placedRectList, vw, vh);
      for (let v = 0; v < variants.length; v += 1) {
        expanded.push(variants[v]);
      }
    }

    let bestCandidate = expanded[0];
    let bestScore = Infinity;

    const prevZone = previousZones.get(ann.id);
    const onLeftSide = pt.x < prod.centerX - 36;
    const onRightSide = pt.x > prod.centerX + 36;

    for (let c = 0; c < expanded.length; c += 1) {
      const cand = expanded[c];
      const r = cand.rect;
      let score = 0;

      // 1. UI Exclusion penalty (persistent header / switcher / right controls)
      for (let u = 0; u < uiExclusions.length; u += 1) {
        const uiArea = rectIntersectionArea(r, uiExclusions[u]);
        if (uiArea > 0) {
          score += 10500 + uiArea * 0.35;
        }
      }

      // 2. Product silhouette collision penalty
      score += computeProductOverlapScore(r, prod);

      // 3. Previously placed label collisions
      for (let p = 0; p < placedRectList.length; p += 1) {
        const otherPadded = padRect(placedRectList[p].rect, LABEL_SEPARATION * 0.5, LABEL_SEPARATION * 0.5);
        const ovArea = rectIntersectionArea(r, otherPadded);
        if (ovArea > 0) {
          score += 5600 + ovArea * 0.35;
        }
      }

      // 4. Pin halo clearance penalty (label must never obscure any hardware anchor dot)
      for (let k = 0; k < points.length; k += 1) {
        const pin = points[k];
        if (!pin.visible) {
          continue;
        }
        if (
          pin.x >= r.left - PIN_RADIUS &&
          pin.x <= r.right + PIN_RADIUS &&
          pin.y >= r.top - PIN_RADIUS &&
          pin.y <= r.bottom + PIN_RADIUS
        ) {
          score += 2200;
        }
      }

      // 5. Same-hemisphere preference so left anchors stay left & right anchors stay right
      const zoneIsLeft =
        cand.zone === 'middle-left' || cand.zone === 'upper-left' || cand.zone === 'lower-left';
      const zoneIsRight =
        cand.zone === 'middle-right' || cand.zone === 'upper-right' || cand.zone === 'lower-right';
      if ((onLeftSide && zoneIsRight) || (onRightSide && zoneIsLeft)) {
        score += 1450;
      }

      // 6. Connector aesthetics score (short, clean, avoiding product/other labels)
      const route = buildBestOrthogonalRoute(
        ann.id,
        pt.x,
        pt.y,
        r,
        cand.align,
        prod,
        placedRectList,
        points,
        uiExclusions,
        vw,
      );
      score += route.score * 0.85;

      // 7. Gentle balance toward lower/right/upper-right negative space if tied
      if (cand.zone === 'middle-left' || cand.zone === 'middle-right') {
        score -= 35;
      }

      // 8. Hysteresis bonus prevents abrupt zone jumping during smooth continuous orbit
      if (prevZone && cand.zone === prevZone) {
        score -= HYSTERESIS_BONUS;
      }

      if (score < bestScore) {
        bestScore = score;
        bestCandidate = cand;
      }
    }

    placedDrafts.push({
      ann,
      pt,
      zone: bestCandidate.zone,
      align: bestCandidate.align,
      rect: bestCandidate.rect,
    });
    placedRectList.push({ id: ann.id, rect: bestCandidate.rect });
  }

  // Final routing pass using ALL finalized label rects so early-placed items never cross later items
  const layouts = new Map<string, ComputedAnnotationLayout>();
  for (let i = 0; i < placedDrafts.length; i += 1) {
    const draft = placedDrafts[i];
    const finalRoute = buildBestOrthogonalRoute(
      draft.ann.id,
      draft.pt.x,
      draft.pt.y,
      draft.rect,
      draft.align,
      prod,
      placedRectList,
      points,
      uiExclusions,
      vw,
    );

    const labelLeft = draft.align === 'right' ? draft.rect.left : draft.rect.right;
    layouts.set(draft.ann.id, {
      id: draft.ann.id,
      zone: draft.zone,
      align: draft.align,
      routeType: finalRoute.routeType,
      polylinePoints: finalRoute.polylinePoints,
      labelLeft,
      labelTop: draft.rect.top,
      labelRect: draft.rect,
    });
  }

  return layouts;
}
