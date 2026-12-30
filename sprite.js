import * as THREE from './three.module.js';

const pixels = [
  '................',
  '..O..........O..',
  '..OO........OO..',
  '..OPOOOOOOOOPO..',
  '..OPPOOOOOOPPO..',
  '..OOOOOOOOOOOO..',
  '.OOOOOOOOOOOOOO.',
  '.OOOBOOOOOOBOOO.',
  '.OOOBOOOOOOBOOO.',
  '.OOOOWWPPWWOOOO.',
  '..OOWWWBBWWWOO..',
  '...OOWWWWWWOO...',
  '....OOOOOOOO....',
  '.....OOWWOO.....',
  '.....OO..OO.....',
  '................'
];

const colors = {
  O: '#ffad51',
  P: '#ff736c',
  B: '#222035',
  W: '#fff4da'
};

const image = document.createElement('canvas');
image.width = image.height = 16;
const ctx = image.getContext('2d');

pixels.forEach((row, y) => {
  for (const [x, cell] of [...row].entries()) {
    if (cell === '.') continue;
    ctx.fillStyle = colors[cell];
    ctx.fillRect(x, y, 1, 1);
  }
});

const texture = new THREE.CanvasTexture(image);
texture.colorSpace = THREE.SRGBColorSpace;
texture.magFilter = THREE.NearestFilter;
texture.minFilter = THREE.NearestFilter;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#253653');
const camera = new THREE.OrthographicCamera(
  -1, 1, 1, -1, 0.1, 10
);
camera.position.z = 3;

const material = new THREE.SpriteMaterial({
  map: texture,
  transparent: true
});
const cat = new THREE.Sprite(material);
cat.scale.set(1.5, 1.5, 1);
scene.add(cat);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(640, 640);
document.querySelector('#stage').append(renderer.domElement);
renderer.render(scene, camera);
