import * as THREE from "three";
const lathe = (pts: number[][], seg = 40) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
const CROWN = [[0, 1.15], [0.45, 1.1], [0.8, 0.95], [0.98, 0.6], [1, 0.2], [0.9, -0.1], [0.7, -0.3], [0, -0.3]];
const ROOT = [[0, -2.3], [0.1, -2.1], [0.26, -1.1], [0.36, -0.25], [0, -0.25]];
export const crownGeo = lathe(CROWN);
export const crownGeoLow = lathe(CROWN, 20);
export const rootGeo = lathe(ROOT, 28);
export const rootGeoLow = lathe(ROOT, 14);
export const canalGeo = (x: number) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(x * 0.3, 0.1, 0), new THREE.Vector3(x * 0.9, -0.6, 0), new THREE.Vector3(x, -1.4, 0), new THREE.Vector3(x * 1.02, -2.1, 0)]), 24, 0.05, 8);
