const RADIUS = 0.35, SPEED = 3.5, LIMIT = 5 - RADIUS;
const clamp = v => Math.max(-LIMIT, Math.min(LIMIT, v));

export function createMovement(agent, obstacles) {
  const stick = document.getElementById('stick');
  const knob = stick.firstElementChild;
  let sx = 0, sy = 0;

  const drag = e => {
    const r = stick.getBoundingClientRect();
    sx = (e.clientX - r.left - r.width / 2) / 40;
    sy = (e.clientY - r.top - r.height / 2) / 40;
    const len = Math.max(1, Math.hypot(sx, sy));
    sx /= len; sy /= len;
    knob.style.transform = `translate(${sx * 35}px, ${sy * 35}px)`;
  };
  stick.addEventListener('pointerdown', e => { stick.setPointerCapture(e.pointerId); drag(e); });
  stick.addEventListener('pointermove', e => { if (stick.hasPointerCapture(e.pointerId)) drag(e); });
  stick.addEventListener('lostpointercapture', () => { sx = sy = 0; knob.style.transform = ''; });

  const blocked = (x, z) => obstacles.some(o =>
    x > o.minX - RADIUS && x < o.maxX + RADIUS && z > o.minZ - RADIUS && z < o.maxZ + RADIUS);

  return dt => {
    if (Math.hypot(sx, sy) < 0.1) return;
    // หมุนทิศจอยสติ๊ก 45 องศา ให้ตรงกับมุมกล้อง
    const dx = (sx + sy) * Math.SQRT1_2 * SPEED * dt;
    const dz = (sy - sx) * Math.SQRT1_2 * SPEED * dt;
    const p = agent.position;
    // ตรวจทีละแกน เพื่อให้ไถลตามขอบของได้
    if (!blocked(clamp(p.x + dx), p.z)) p.x = clamp(p.x + dx);
    if (!blocked(p.x, clamp(p.z + dz))) p.z = clamp(p.z + dz);
    agent.rotation.y = Math.atan2(dx, dz);
  };
}
