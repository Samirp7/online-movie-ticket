const USERS_DB_KEY = 'emovieticket_users_db_v1';
const ACTIVE_USER_KEY = 'emovieticket_active_member_v1';

export function getMemberTier(lifetimePoints = 0) {
  if (lifetimePoints >= 1500) {
    return { name: 'Platinum VIP', badge: 'PLATINUM', earnRate: 0.15, color: 'amber' };
  }
  if (lifetimePoints >= 500) {
    return { name: 'Gold Club', badge: 'GOLD', earnRate: 0.12, color: 'indigo' };
  }
  return { name: 'Silver Member', badge: 'SILVER', earnRate: 0.1, color: 'emerald' };
}

function readUsersDb() {
  try {
    return JSON.parse(localStorage.getItem(USERS_DB_KEY) || '[]');
  } catch {
    return [];
  }
}

function writeUsersDb(users) {
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
}

export function getActiveMember() {
  try {
    return JSON.parse(localStorage.getItem(ACTIVE_USER_KEY) || 'null');
  } catch {
    return null;
  }
}

export function registerMember({ fullName, phone, email, password }) {
  const cleanPhone = String(phone || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();

  if (!fullName || !cleanPhone || !password) {
    return { ok: false, error: 'Please enter your full name, mobile number, and password.' };
  }

  const users = readUsersDb();
  const exists = users.find(
    (u) => u.phone === cleanPhone || (cleanEmail && u.email === cleanEmail)
  );
  if (exists) {
    return { ok: false, error: 'An account with this mobile number or email already exists.' };
  }

  const newMember = {
    memberId: `INF-${Math.floor(100000 + Math.random() * 900000)}`,
    fullName: fullName.trim(),
    phone: cleanPhone,
    email: cleanEmail || `${cleanPhone}@emovieticket.np`,
    password,
    points: 100, // Instant registration bonus
    lifetimePoints: 100,
    joinedAt: new Date().toISOString(),
    history: [
      {
        id: `TXN-${Date.now()}`,
        type: 'EARN',
        points: 100,
        reason: 'Infinity / eMovieTicket Club Welcome Bonus',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      },
    ],
  };

  writeUsersDb([newMember, ...users]);
  localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(newMember));
  return { ok: true, member: newMember };
}

export function loginMember({ identifier, password }) {
  const cleanId = String(identifier || '').trim().toLowerCase();
  const users = readUsersDb();
  const found = users.find(
    (u) =>
      (u.phone.toLowerCase() === cleanId || u.email.toLowerCase() === cleanId) &&
      u.password === password
  );

  if (!found) {
    return { ok: false, error: 'Invalid mobile/email or password. Please register if new.' };
  }

  localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(found));
  return { ok: true, member: found };
}

export function logoutMember() {
  localStorage.removeItem(ACTIVE_USER_KEY);
}

export function applyBookingPoints({ memberId, amountPaid, pointsRedeemed = 0, movieTitle }) {
  if (!memberId) return { earnedPoints: 0, member: null };

  const users = readUsersDb();
  const idx = users.findIndex((u) => u.memberId === memberId);
  if (idx === -1) return { earnedPoints: 0, member: null };

  const member = { ...users[idx] };
  const tier = getMemberTier(member.lifetimePoints);
  const earnedPoints = Math.max(10, Math.round(amountPaid * tier.earnRate));

  const today = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const newLogs = [];
  if (pointsRedeemed > 0) {
    newLogs.push({
      id: `RED-${Date.now()}`,
      type: 'REDEEM',
      points: -pointsRedeemed,
      reason: `Redeemed on ${movieTitle}`,
      date: today,
    });
  }
  newLogs.push({
    id: `ERN-${Date.now() + 1}`,
    type: 'EARN',
    points: earnedPoints,
    reason: `Ticket Purchase (${movieTitle})`,
    date: today,
  });

  member.points = Math.max(0, member.points - pointsRedeemed + earnedPoints);
  member.lifetimePoints = (member.lifetimePoints || 0) + earnedPoints;
  member.history = [...newLogs, ...(member.history || [])];

  users[idx] = member;
  writeUsersDb(users);
  localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(member));

  return { earnedPoints, member };
}