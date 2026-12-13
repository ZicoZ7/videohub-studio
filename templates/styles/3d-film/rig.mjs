import * as T from 'three';

const shapes = {
  sphere: new T.SphereGeometry(1, 24, 16),
  capsule: new T.CapsuleGeometry(.5, .65, 7, 16),
  box: new T.BoxGeometry(),
  cylinder: new T.CylinderGeometry(1, 1, 1, 24),
};
export const material = (color, extra) => new T.MeshStandardMaterial({color, roughness:.79, ...extra});
export function mesh(parent, geometry, mat, x, y, z, sx, sy, sz) {
  const item = new T.Mesh(shapes[geometry] ?? geometry, mat);
  item.position.set(x,y,z);
  item.scale.set(sx,sy,sz);
  item.castShadow = item.receiveShadow = true;
  parent.add(item);
  return item;
}

