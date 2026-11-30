export const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
export const COLS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export function getSeatTier(row) {
  if (['G', 'H'].includes(row)) {
    return { name: 'VIP Recliner', price: 22, badge: 'VIP', color: 'amber' };
  }
  if (['D', 'E', 'F'].includes(row)) {
    return { name: 'Executive Plus', price: 16, badge: 'EXEC', color: 'indigo' };
  }
  return { name: 'Standard', price: 12, badge: 'STD', color: 'slate' };
}

export function calculateSeatPerspective(seatId = 'E6') {
  const match = String(seatId).match(/^([A-H])(\d+)$/i);
  const rowLetter = match ? match[1].toUpperCase() : 'E';
  const colNumber = match ? Math.min(12, Math.max(1, parseInt(match[2], 10))) : 6;

  const rowIndex = Math.max(0, ROWS.indexOf(rowLetter)); // 0 (front) -> 7 (back)
  const centerCol = 6.5;
  const colOffset = colNumber - centerCol; // -5.5 (far left) -> +5.5 (far right)

  // Physical distance & angles
  const distanceMeters = +(5.5 + rowIndex * 2.15).toFixed(1);
  const horizontalAngle = +(colOffset * 5.2).toFixed(1); // degrees off-center
  const neckTiltDeg = +(Math.max(0, 26 - rowIndex * 3.4)).toFixed(1);

  // 3D CSS Camera Transforms
  const rotateY = +(-colOffset * 3.8).toFixed(2); // turns screen perspective toward viewer
  const rotateX = +(Math.max(-4, 14 - rowIndex * 2.2)).toFixed(2); // tilts screen upward for front rows
  const scale = +(1.34 - rowIndex * 0.068).toFixed(3); // closer rows fill more field of view
  const translateX = +(-colOffset * 18).toFixed(1);
  const translateY = +(18 - rowIndex * 4.5).toFixed(1);

  // Immersion & Sightline Score (0 - 100)
  const rowIdealPenalty = Math.abs(rowIndex - 4.5) * 4.2; // Row E/F is optical sweet spot
  const centerPenalty = Math.abs(colOffset) * 3.6;
  const immersionScore = Math.max(54, Math.min(99, Math.round(99 - rowIdealPenalty - centerPenalty)));

  let verdictLabel = 'Balanced View';
  let verdictTone = 'emerald';
  if (immersionScore >= 92) {
    verdictLabel = 'Director’s Sweet Spot';
    verdictTone = 'emerald';
  } else if (rowIndex <= 1) {
    verdictLabel = 'Ultra-Close IMAX Fill';
    verdictTone = 'amber';
  } else if (Math.abs(colOffset) >= 4) {
    verdictLabel = 'Angled Side Perspective';
    verdictTone = 'sky';
  } else if (rowIndex >= 6) {
    verdictLabel = 'VIP Panoramic Lounge';
    verdictTone = 'purple';
  }

  const audioBalance =
    Math.abs(colOffset) <= 1.5
      ? 'Dolby Center-Locked'
      : colOffset < 0
      ? `Left Channel +${Math.round(Math.abs(colOffset) * 4)}%`
      : `Right Channel +${Math.round(Math.abs(colOffset) * 4)}%`;

  return {
    seatId: `${rowLetter}${colNumber}`,
    rowLetter,
    colNumber,
    rowIndex,
    colOffset,
    distanceMeters,
    horizontalAngle,
    neckTiltDeg,
    rotateX,
    rotateY,
    scale,
    translateX,
    translateY,
    immersionScore,
    verdictLabel,
    verdictTone,
    audioBalance,
    tier: getSeatTier(rowLetter),
  };
}

// Smart AI-style finder: picks the highest-scoring contiguous block of seats
export function findBestContiguousSeats(occupiedSeats = [], partySize = 2) {
  const occupied = new Set(occupiedSeats);
  let bestGroup = [];
  let bestAvgScore = -1;

  for (const row of ROWS) {
    for (let startIdx = 0; startIdx <= COLS.length - partySize; startIdx++) {
      const candidate = [];
      let totalScore = 0;
      let blocked = false;

      for (let k = 0; k < partySize; k++) {
        const id = `${row}${COLS[startIdx + k]}`;
        if (occupied.has(id)) {
          blocked = true;
          break;
        }
        candidate.push(id);
        totalScore += calculateSeatPerspective(id).immersionScore;
      }

      if (!blocked) {
        const avg = totalScore / partySize;
        if (avg > bestAvgScore) {
          bestAvgScore = avg;
          bestGroup = candidate;
        }
      }
    }
  }

  return bestGroup;
}