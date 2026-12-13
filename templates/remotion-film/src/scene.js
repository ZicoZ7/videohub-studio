import * as THREE from 'three';

// Replace this sample with the film's world, characters and shot poses.
export function createScene(canvas, {width, height, fps}) {
  const renderer = new THREE.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: true});
  renderer.setSize(width, height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#b6d4f6');
  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  const distance = 5 / Math.min(1, camera.aspect);
  camera.position.set(0, distance * 0.3, distance);
  camera.lookAt(0, 0, 0);

  const geometry = new THREE.BoxGeometry(1.3, 1.3, 1.3);
  const material = new THREE.MeshStandardMaterial({color: '#ed7450', roughness: 0.65});
  const subject = new THREE.Mesh(geometry, material);
  scene.add(subject, new THREE.HemisphereLight('#fff2de', '#758cae', 2));
  const key = new THREE.DirectionalLight('#fff3df', 2.5);
  key.position.set(3, 5, 4);
  scene.add(key);

  return {
    drawFrame(frame) {
      const seconds = frame / fps;
      subject.position.y = 0.16 * Math.sin(seconds * 3);
      subject.rotation.set(0.28, 0.35 + seconds, 0);
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
