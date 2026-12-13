import { Box3 } from 'three';

// In this staging convention the camera stays on the +Z side of the set.
// If both the eye and the full stance are beyond the prop's front face,
// the prop cannot intersect any camera ray to the actor's feet.
export function foregroundFootLane(meshes, clearance = .06) {
  const bounds = new Box3();
  for (const mesh of meshes) bounds.union(new Box3().setFromObject(mesh));
  if (bounds.isEmpty()) throw new Error('A prop is required to establish a foot lane');
  return (depth, radius, camera) => {
    const staged = Math.max(depth, bounds.max.z + radius + clearance);
    if (camera.position.z <= staged + radius) {
      throw new Error('The foreground foot lane needs room between the prop and the camera');
    }
    return staged;
  };
}
