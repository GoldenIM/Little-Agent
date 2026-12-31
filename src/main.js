import * as THREE from 'three';
import { createWorld } from './game.js';
import { createCamera } from './camera.js';
import { createMovement } from './movement.js';
import { createInteraction } from './interaction.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
document.body.prepend(renderer.domElement);

const world = createWorld();
const view = createCamera();
const move = createMovement(world.agent, world.obstacles);
const interact = createInteraction(world.agent, world.items);

function resize() {
  renderer.setSize(innerWidth, innerHeight);
  view.resize(innerWidth / innerHeight);
}
addEventListener('resize', resize);
resize();

let playing = false;
const play = document.getElementById('play');
play.disabled = false;
play.textContent = 'เปิดร้าน';
play.onclick = () => { playing = true; document.getElementById('start').hidden = true; };

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (playing) { move(dt); interact(); }
  view.follow(world.agent, dt);
  renderer.render(world.scene, view.camera);
});
