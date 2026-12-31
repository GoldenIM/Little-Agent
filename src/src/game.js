import * as THREE from 'three';

const cube = new THREE.BoxGeometry(1, 1, 1);
const mats = {};
const mat = c => mats[c] ??= new THREE.MeshLambertMaterial({ color: c });

export function createWorld() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#f6e3d7');
  scene.add(new THREE.HemisphereLight('#fff6ea', '#a58fb0', 2.6));
  const sun = new THREE.DirectionalLight('#ffe3bd', 1);
  sun.position.set(3, 8, 5);
  scene.add(sun);

  const obstacles = [];
  const items = [];
  // กล่องหนึ่งใบ: ขนาด (w,h,d) ตำแหน่งกึ่งกลาง (x,y,z)
  const box = (color, w, h, d, x, y, z, parent = scene) => {
    const m = new THREE.Mesh(cube, mat(color));
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  // ของที่เดินชนได้ และสำรวจได้ถ้าใส่ข้อความ
  const solid = (color, w, h, d, x, z, text) => {
    box(color, w, h, d, x, h / 2, z);
    const area = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 };
    obstacles.push(area);
    if (text) items.push({ ...area, text });
  };

  box('#d9b99b', 10, 0.2, 10, 0, -0.1, 0);          // พื้น
  box('#b9d3c2', 10, 2.6, 0.2, 0, 1.3, -5.1);       // ผนังหลัง
  box('#c9c0df', 0.2, 2.6, 10, -5.1, 1.3, 0);       // ผนังซ้าย
  box('#e8a9a9', 3.4, 0.02, 2.6, 0.5, 0.01, 1);     // พรม

  solid('#a9785f', 2.4, 0.9, 1.1, 0.5, -2, 'โต๊ะทำงาน: มีจดหมายไม่ลงชื่อ เขียนว่า "ดูที่กระถางต้นไม้"');
  box('#fff8f0', 0.6, 0.04, 0.4, 0.2, 0.93, -2);
  box('#ffd49a', 0.25, 0.4, 0.25, 1.3, 1.1, -2.2);  // โคมไฟ

  for (const x of [-3.2, 2.8]) {                    // ชั้นหนังสือ
    solid('#8f6b5c', 2, 2.2, 0.7, x, -4.6, 'ชั้นหนังสือ: ฝุ่นจับทุกเล่ม ยกเว้นเล่มสีฟ้า');
    ['#e8a9a9', '#9fc5e8', '#b9d3c2', '#ffd49a'].forEach((c, i) => {
      box(c, 0.25, 0.5, 0.1, x - 0.6 + i * 0.4, 1.55, -4.22);
      box(c, 0.25, 0.45, 0.1, x + 0.6 - i * 0.4, 0.75, -4.22);
    });
  }

  solid('#c98f72', 0.7, 0.6, 0.7, -4.2, 3.2, 'กระถางต้นไม้: มีกุญแจดอกเล็กซ่อนอยู่ใต้ใบ!');
  box('#8fbf8a', 0.9, 0.8, 0.9, -4.2, 1, 3.2);
  solid('#9fb4d8', 1, 1, 2, -4.4, -0.8, 'ตู้เอกสาร: ลิ้นชักล็อกอยู่ ต้องหากุญแจ');
  solid('#b58a6c', 1, 0.8, 1, 3.8, 2.5, 'ลังพัสดุ: ส่งจากคนที่ใช้ชื่อว่า "M"');

  const agent = new THREE.Group();
  box('#c7a27c', 0.6, 0.7, 0.4, 0, 0.65, 0, agent);    // เสื้อโค้ต
  box('#6d5a78', 0.22, 0.3, 0.3, -0.16, 0.15, 0, agent);
  box('#6d5a78', 0.22, 0.3, 0.3, 0.16, 0.15, 0, agent);
  box('#f6d0b1', 0.55, 0.5, 0.5, 0, 1.25, 0, agent);   // หัว
  box('#8f6b5c', 0.85, 0.08, 0.8, 0, 1.53, 0, agent);  // ปีกหมวก
  box('#8f6b5c', 0.5, 0.25, 0.45, 0, 1.68, 0, agent);
  box('#4a3b52', 0.08, 0.08, 0.02, -0.12, 1.28, 0.26, agent);
  box('#4a3b52', 0.08, 0.08, 0.02, 0.12, 1.28, 0.26, agent);
  agent.position.set(0.5, 0, 1.5);
  scene.add(agent);

  return { scene, agent, obstacles, items };
}
