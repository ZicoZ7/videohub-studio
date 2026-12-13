import * as T from 'three';

// Repeats a single small surface sample across measured real-world dimensions,
// preventing grass and river maps from stretching into frame-sized patches.
export function repeatSurfaceTexture(texture, repeatsX, repeatsY) {
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(repeatsX, repeatsY);
  texture.needsUpdate = true;
  return texture;
}
