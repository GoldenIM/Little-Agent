import * as THREE from 'three';

export function createCamera() {
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const focus = new THREE.Vector3();
  return {
    camera,
    resize(aspect) {
      // ให้เห็นกว้างอย่างน้อย 9 หน่วย ทั้งจอตั้งและจอนอน
      const h = Math.max(9, 9 / aspect), w = h * aspect;
      Object.assign(camera, { left: -w / 2, right: w / 2, top: h / 2, bottom: -h / 2 });
      camera.updateProjectionMatrix();
    },
    follow(target, dt) {
      focus.lerp(target.position, 1 - Math.exp(-5 * dt));
      camera.position.set(focus.x + 10, 10, focus.z + 10);
      camera.lookAt(focus.x, 0.5, focus.z);
    }
  };
}
