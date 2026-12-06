import {
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  SRGBColorSpace,
} from 'three';
import type { Object3D } from 'three';

export function addVolleyball(parent: Object3D) {
  const width = 256;
  const height = 128;
  const pixels = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    const latitude = Math.PI * ((y + 0.5) / height);
    const panelWidth = 0.32 * Math.sin(latitude);
    for (let x = 0; x < width; x++) {
      // Stagger the curved panels across the UV seam and taper their tips at the poles.
      const panel = (3 * ((x + 0.5) / width) + 0.76 * Math.cos(latitude)) % 1;
      const distance = Math.abs(panel - Math.round(panel));
      const blue = distance > panelWidth;
      const seam = Math.abs(distance - panelWidth) < 0.012;
      const offset = (y * width + x) * 4;
      pixels[offset] = blue ? (seam ? 19 : 31) : seam ? 206 : 250;
      pixels[offset + 1] = blue ? (seam ? 46 : 76) : seam ? 147 : 194;
      pixels[offset + 2] = blue ? (seam ? 91 : 158) : 24;
      pixels[offset + 3] = 255;
    }
  }

  const map = new DataTexture(pixels, width, height);
  map.colorSpace = SRGBColorSpace;
  map.magFilter = LinearFilter;
  map.minFilter = LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;

  const material = new MeshStandardMaterial({ map, roughness: 0.72 });
  const ball = new Mesh(new SphereGeometry(0.185, 32, 24), material);
  ball.name = 'volleyball';
  ball.position.set(0.98, 0.23, 1.72);
  ball.rotation.set(0.5, -0.6, -0.35);
  ball.castShadow = true;
  ball.receiveShadow = true;
  parent.add(ball);
}
