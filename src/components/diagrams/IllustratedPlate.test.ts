import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ILLUSTRATED_PLATES,
  resolvePinCalloutPositions,
  type DiagramPin,
} from './IllustratedPlate';

interface Point {
  x: number;
  y: number;
}

function cross(o: Point, a: Point, b: Point): number {
  return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

function segmentsIntersect(p1: Point, p2: Point, q1: Point, q2: Point): boolean {
  const d1 = cross(p1, p2, q1);
  const d2 = cross(p1, p2, q2);
  const d3 = cross(q1, q2, p1);
  const d4 = cross(q1, q2, p2);

  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
    return true;
  }
  return false;
}

test('resolvePinCalloutPositions auto-places left/right margins and enforces >=16% vertical gap', () => {
  const pins: DiagramPin[] = [
    { letter: 'A', x: 30, y: 40, label: 'A', sublabel: '', color: '#000' },
    { letter: 'B', x: 35, y: 42, label: 'B', sublabel: '', color: '#000' },
    { letter: 'C', x: 60, y: 50, label: 'C', sublabel: '', color: '#000' },
    { letter: 'D', x: 75, y: 52, label: 'D', sublabel: '', color: '#000' },
  ];

  const resolved = resolvePinCalloutPositions(pins);
  assert.equal(resolved[0].resolvedBadgeX, 7);
  assert.equal(resolved[1].resolvedBadgeX, 7);
  assert.equal(resolved[2].resolvedBadgeX, 93);
  assert.equal(resolved[3].resolvedBadgeX, 93);

  assert.ok(
    Math.abs(resolved[1].resolvedBadgeY - resolved[0].resolvedBadgeY) >= 16,
    'Left-side badges must maintain >=16% vertical gap',
  );
  assert.ok(
    Math.abs(resolved[3].resolvedBadgeY - resolved[2].resolvedBadgeY) >= 16,
    'Right-side badges must maintain >=16% vertical gap',
  );
});

test('all 14 ILLUSTRATED_PLATES have non-overlapping margin badges and zero crossing leader lines', () => {
  const entries = Object.entries(ILLUSTRATED_PLATES);
  assert.equal(entries.length, 14, 'Expected exactly 14 illustrated plates');

  for (const [diagramId, plate] of entries) {
    assert.ok(plate, `Plate ${diagramId} must exist`);
    const resolved = resolvePinCalloutPositions(plate.pins);

    // Check bounds and same-side >=16% vertical spacing
    const left = resolved.filter((p) => p.resolvedBadgeX < 50).sort((a, b) => a.resolvedBadgeY - b.resolvedBadgeY);
    const right = resolved.filter((p) => p.resolvedBadgeX >= 50).sort((a, b) => a.resolvedBadgeY - b.resolvedBadgeY);

    for (const side of [left, right]) {
      for (let i = 0; i < side.length; i += 1) {
        assert.ok(
          side[i].resolvedBadgeX >= 5 && side[i].resolvedBadgeX <= 95,
          `${diagramId} pin ${side[i].letter} badgeX out of bounds`,
        );
        assert.ok(
          side[i].resolvedBadgeY >= 10 && side[i].resolvedBadgeY <= 90,
          `${diagramId} pin ${side[i].letter} badgeY out of bounds`,
        );
        if (i > 0) {
          const gap = side[i].resolvedBadgeY - side[i - 1].resolvedBadgeY;
          assert.ok(
            gap >= 16,
            `${diagramId}: pins ${side[i - 1].letter} & ${side[i].letter} vertical gap ${gap}% < 16%`,
          );
        }
      }
    }

    // Check pairwise non-crossing leader lines
    for (let i = 0; i < resolved.length; i += 1) {
      for (let j = i + 1; j < resolved.length; j += 1) {
        const a = resolved[i];
        const b = resolved[j];
        const crosses = segmentsIntersect(
          { x: a.x, y: a.y },
          { x: a.resolvedBadgeX, y: a.resolvedBadgeY },
          { x: b.x, y: b.y },
          { x: b.resolvedBadgeX, y: b.resolvedBadgeY },
        );
        assert.equal(
          crosses,
          false,
          `${diagramId}: leader lines for ${a.letter} and ${b.letter} cross each other`,
        );
      }
    }
  }

  // Specific requested placements
  const brainB = ILLUSTRATED_PLATES.human_brain!.pins.find((p) => p.letter === 'B')!;
  assert.equal(brainB.badgeX, 8);
  assert.equal(brainB.badgeY, 58);

  const ommatidium = resolvePinCalloutPositions(ILLUSTRATED_PLATES.ommatidium_eye!.pins);
  assert.ok(ommatidium[0].resolvedBadgeX < 50, 'ommatidium A on left');
  assert.ok(ommatidium[1].resolvedBadgeX > 50, 'ommatidium B on right');
  assert.ok(ommatidium[2].resolvedBadgeX < 50, 'ommatidium C on left');
  assert.ok(ommatidium[3].resolvedBadgeX > 50, 'ommatidium D on right');
});
