import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// 1. SCENE, CAMERA, RENDERER
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000); 

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);

camera.position.set(0, 0, 5.5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

document.body.appendChild(renderer.domElement);

// 2. ORBIT CONTROLS
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

// 3. TEKSTUR BUMI
const textureLoader = new THREE.TextureLoader();

// Mengambil gambar peta permukaan Bumi asli dan peta awan dari repositori publik terpercaya
const earthTexture = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg');
const cloudsTexture = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png');

// 4. MEMBUAT BUMI
const geometry = new THREE.SphereGeometry(2, 64, 64);

const material = new THREE.MeshStandardMaterial({
    map: earthTexture,
    roughness: 0.6,
    metalness: 0.0
});

const earth = new THREE.Mesh(geometry, material);

scene.add(earth);

// 5. LAYER AWAN (EFEK 3D AWAN TERLIHAT NYATA) 
const cloudGeometry = new THREE.SphereGeometry(2.02, 64, 64);

const cloudMaterial = new THREE.MeshStandardMaterial({
    map: cloudsTexture,
    transparent: true, // Mengaktifkan transparansi agar samudra di bawahnya tetap terlihat
    blending: THREE.NormalBlending
});

const cloudLayer = new THREE.Mesh(cloudGeometry, cloudMaterial);

scene.add(cloudLayer);

// 6. PENCAHAYAAN (MATAHARI)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.05); 
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xffffff, 4.0);

sunLight.position.set(6, 2, 5);
 
scene.add(sunLight);

// 7. ANIMASI
function animate() {
    requestAnimationFrame(animate);
    // Bumi berputar perlahan pada porosnya
    earth.rotation.y += 0.001;

    cloudLayer.rotation.y += 0.0013;

    controls.update();

    renderer.render(scene, camera);
}

animate();

// 8. RESPONSIVE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
