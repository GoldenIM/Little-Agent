export function createInteraction(agent, items) {
  const btn = document.getElementById('act');
  const msg = document.getElementById('msg');
  let near = null, shown = null;

  // ระยะจากตัวละครถึงขอบของ
  const distance = o => {
    const { x, z } = agent.position;
    return Math.hypot(Math.max(o.minX - x, 0, x - o.maxX), Math.max(o.minZ - z, 0, z - o.maxZ));
  };
  btn.addEventListener('pointerdown', () => {
    if (!near) return;
    shown = near;
    msg.textContent = near.text;
    msg.hidden = false;
  });

  return () => {
    near = items.find(o => distance(o) < 0.8) ?? null;
    btn.disabled = !near;
    if (shown && distance(shown) >= 0.8) { msg.hidden = true; shown = null; }
  };
}
