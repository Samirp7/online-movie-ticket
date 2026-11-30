import { ROWS, COLS, getTierForRow } from '../data/mockCinemaData';

/**
 * Computes realistic 3D first-person viewing geometry from any auditorium seat
 * toward the curved cinema screen.
 */
export function calculateSeatPerspective(seatId) {
  if (!seatId || seatId.length < 2) {
    return calculateSeatPerspective('E6');
  }

  const rowLetter = seatId[0].toUpperCase();
  const colNumber = parseInt(seatId.slice(1), 10) || 6;

  const rowIndex = Math.max(0, ROWS.indexOf(rowLetter)); // 0 (Front A) -> 8 (Back I)
  const colIndex = Math.max(0, Math.min(COLS.length - 1, colNumber - 1)); // 0 (Left 1) -> 11 (Right 12)

  const totalRows = ROWS.length;
  const centerCol = (COLS.length - 1) / 2; // 5.5 (between col 6 and 7)

  // Normalized coordinates:
  // rowNorm: 0.0 (Row A, closest to screen) -> 1.0 (Row I, back VIP)
  const rowNorm = rowIndex / (totalRows - 1);
  // colNorm: -1.0 (Far Left Col 1) -> 0.0 (Dead Center) -> +1.0 (Far Right Col 12)
  const colNorm = (colIndex - centerCol) / centerCol;

  // Physical auditorium distance in meters (6.5m in Row A to 21.5m in Row I)
  const distanceMeters = +(6.5 + rowNorm * 15.0).toFixed(1);

  // Horizontal viewing azimuth angle in degrees (-34 deg left to +34 deg right)
  const horizontalAngleDeg = Math.round(colNorm * 34);

  // Vertical neck tilt angle (+32 deg looking up in Row A, ~0 deg eye-level in Row E, -11 deg looking slightly down in Row I)
  const verticalTiltDeg = Math.round(32 * Math.pow(1 - rowNorm, 1.35) - 11 * Math.pow(rowNorm, 1.4));

  // Visual scale of the screen in the POV viewport (1.36x in front row -> 0.68x in back row)
  const screenScale = +(1.36 - rowNorm * 0.68).toFixed(3);

  // 3D CSS perspective rotations & shifts
  // Sitting on the left (colNorm < 0) means looking right toward center -> positive rotateY & right shift
  const rotateYDeg = +(-colNorm * 22).toFixed(2);
  const rotateXDeg = +(verticalTiltDeg * 0.42).toFixed(2);
  const panXPercent = +(-colNorm * 18).toFixed(2);
  const panYPercent = +(-verticalTiltDeg * 0.55).toFixed(2);

  // Number of tiered stadium seat rows visible in front of the viewer (0 in Row A, up to 8 in Row I)
  const rowsAhead = rowIndex;

  // Sightline comfort score (0-100)
  const rowPenalty = Math.abs(rowNorm - 0.54) * 42;
  const colPenalty = Math.abs(colNorm) * 24;
  const sightlineScore = Math.max(62, Math.min(99, Math.round(100 - rowPenalty - colPenalty)));

  let sightlineBadge = 'Great View';
  let badgeTone = 'emerald';
  if (sightlineScore >= 92) {
    sightlineBadge = 'Director Sweet Spot';
    badgeTone = 'emerald';
  } else if (rowIndex <= 1) {
    sightlineBadge = 'Ultra-Close Immersive';
    badgeTone = 'sky';
  } else if (rowIndex >= 7 && Math.abs(colNorm) <= 0.45) {
    sightlineBadge = 'VIP Elevated Panorama';
    badgeTone = 'amber';
  } else if (Math.abs(colNorm) > 0.65) {
    sightlineBadge = 'Side Angle Perspective';
    badgeTone = 'amber';
  }

  const tier = getTierForRow(rowLetter);

  return {
    seatId: `${rowLetter}${colNumber}`,
    rowLetter,
    colNumber,
    rowIndex,
    colIndex,
    rowNorm,
    colNorm,
    tier,
    distanceMeters,
    horizontalAngleDeg,
    verticalTiltDeg,
    screenScale,
    rotateYDeg,
    rotateXDeg,
    panXPercent,
    panYPercent,
    rowsAhead,
    sightlineScore,
    sightlineBadge,
    badgeTone,
  };
}

export function stepSeatId(currentSeatId, dRow, dCol) {
  const rowLetter = currentSeatId?.[0]?.toUpperCase() || 'E';
  const colNumber = parseInt(currentSeatId?.slice(1), 10) || 6;

  const nextRowIdx = Math.max(0, Math.min(ROWS.length - 1, ROWS.indexOf(rowLetter) + dRow));
  const nextColNum = Math.max(1, Math.min(COLS.length, colNumber + dCol));

  return `${ROWS[nextRowIdx]}${nextColNum}`;
}
