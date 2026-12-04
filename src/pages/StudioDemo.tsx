import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS3DObject, CSS3DRenderer } from 'three/addons/renderers/CSS3DRenderer.js';
import './StudioDemo.css';

type View = 'room' | 'desk' | 'screen';
const ASSETS = '/3d/henryjeff';
const VIEWS = {
  room: { position: [-16000, 10000, 16000], target: [0, -800, 0] },
  desk: { position: [0, 1800, 5500], target: [0, 500, 0] },
  screen: { position: [0, 950, 2300], target: [0, 950, 255] },
} as const;

// Room assets and monitor placement adapted from Henry Heffernan's portfolio.
// Original copyright and license: /3d/henryjeff/LICENSE.txt.
export default function StudioDemo() {
  const hostRef = useRef<HTMLDivElement>(null);
  const navigateRef = useRef<(view: View) => void>(() => {});
  const [view, setView] = useState<View>('room');
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let frame = 0;
    let transitioning = true;
    let currentView: View = 'room';
    let lastTime = performance.now();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const cssScene = new THREE.Scene();
    const textures = new Set<THREE.Texture>();
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setError('This browser could not start the 3D view. You can still open the standard website.');
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = 'studio-webgl';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D studio. Drag to look around and scroll to zoom.');
    const cssRenderer = new CSS3DRenderer();
    cssRenderer.domElement.className = 'studio-css';
    host.append(cssRenderer.domElement, renderer.domElement);
    const camera = new THREE.PerspectiveCamera(35, 1, 10, 900000);
    camera.position.set(-20000, 14000, 24000);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 1600;
    controls.maxDistance = 45000;
    controls.maxPolarAngle = Math.PI / 2;
    controls.target.set(0, -800, 0);
    const destination = new THREE.Vector3();
    const focalPoint = new THREE.Vector3();
    const screenElement = document.createElement('div');
    screenElement.className = 'studio-monitor';
    const iframe = document.createElement('iframe');
    iframe.title = "Carl's personal website on the studio monitor";
    iframe.src = '/about';
    iframe.tabIndex = -1;
    screenElement.append(iframe);
    const screen = new CSS3DObject(screenElement);
    screen.position.set(0, 950, 255);
    screen.rotation.x = THREE.MathUtils.degToRad(-3);
    cssScene.add(screen);
    // A transparent cutout lets the real webpage sit behind the WebGL monitor.
    const screenGeometry = new THREE.PlaneGeometry(1280, 1024);
    const screenMaterial = new THREE.MeshBasicMaterial({
      side: THREE.DoubleSide, opacity: 0, transparent: true, blending: THREE.NoBlending,
    });
    geometries.add(screenGeometry);
    materials.add(screenMaterial);
    const cutout = new THREE.Mesh(screenGeometry, screenMaterial);
    cutout.position.copy(screen.position);
    cutout.rotation.copy(screen.rotation);
    scene.add(cutout);

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      cssRenderer.setSize(width, height);
      if (currentView === 'screen') {
        destination.z = 255 + Math.max(2900, 1500 / camera.aspect);
        transitioning = true;
      }
    };
    const selectView = (next: View) => {
      currentView = next;
      destination.fromArray(VIEWS[next].position);
      focalPoint.fromArray(VIEWS[next].target);
      if (next === 'screen') destination.z = 255 + Math.max(2900, 1500 / camera.aspect);
      transitioning = true;
      controls.enabled = next !== 'screen';
      renderer.domElement.style.pointerEvents = next === 'screen' ? 'none' : 'auto';
      screenElement.style.pointerEvents = next === 'screen' ? 'auto' : 'none';
      iframe.tabIndex = next === 'screen' ? 0 : -1;
      if (document.activeElement === iframe) iframe.blur();
      setView(next);
    };
    navigateRef.current = selectView;
    const onControlStart = () => { transitioning = false; };
    controls.addEventListener('start', onControlStart);
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') selectView('desk');
    };
    const onIframeLoad = () => {
      // Same-origin iframe: let Escape return to the room even while typing inside it.
      iframe.contentWindow?.addEventListener('keydown', onEscape);
    };
    iframe.addEventListener('load', onIframeLoad);
    window.addEventListener('keydown', onEscape);
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    selectView('room');

    const manager = new THREE.LoadingManager();
    manager.onProgress = (_url, complete, total) => {
      if (!disposed) setProgress(Math.round(complete / total * 100));
    };
    const loader = new GLTFLoader(manager);
    const textureLoader = new THREE.TextureLoader(manager);
    const parts = [
      ['World/environment.glb', 'World/baked_environment.jpg'],
      ['Computer/computer_setup.glb', 'Computer/baked_computer.jpg'],
      ['Decor/decor.glb', 'Decor/baked_decor_modified.jpg'],
    ];
    Promise.all(parts.map(async ([modelPath, texturePath]) => {
      const texturePromise = textureLoader.loadAsync(`${ASSETS}/models/${texturePath}`).then(texture => {
        if (disposed) texture.dispose();
        else textures.add(texture);
        return texture;
      });
      const modelPromise = loader.loadAsync(`${ASSETS}/models/${modelPath}`).then(model => {
        model.scene.traverse(child => {
          if (!(child instanceof THREE.Mesh)) return;
          const originalMaterials = Array.isArray(child.material) ? child.material : [child.material];
          for (const material of originalMaterials) material.dispose();
          if (disposed) child.geometry.dispose();
          else geometries.add(child.geometry);
        });
        return model;
      });
      const [model, texture] = await Promise.all([modelPromise, texturePromise]);
      if (disposed) return;
      texture.flipY = false;
      texture.colorSpace = THREE.SRGBColorSpace;
      const material = new THREE.MeshBasicMaterial({ map: texture });
      materials.add(material);
      model.scene.traverse(child => {
        if (!(child instanceof THREE.Mesh)) return;
        child.scale.setScalar(900);
        child.material = material;
      });
      scene.add(model.scene);
    })).then(() => {
      if (!disposed) setLoaded(true);
    }).catch(() => {
      if (!disposed) setError('The room could not finish loading. Reload to try again, or open the standard website.');
    });

    const animate = (time: number) => {
      if (disposed) return;
      const delta = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;
      if (!document.hidden) {
        if (transitioning) {
          const alpha = reducedMotion ? 1 : 1 - Math.exp(-delta * 4);
          camera.position.lerp(destination, alpha);
          controls.target.lerp(focalPoint, alpha);
          if (camera.position.distanceTo(destination) < 0.5 && controls.target.distanceTo(focalPoint) < 0.5) {
            transitioning = false;
          }
        }
        controls.update();
        renderer.render(scene, camera);
        cssRenderer.render(cssScene, camera);
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('keydown', onEscape);
      iframe.contentWindow?.removeEventListener('keydown', onEscape);
      iframe.removeEventListener('load', onIframeLoad);
      iframe.src = 'about:blank';
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) material.dispose();
      for (const texture of textures) texture.dispose();
      scene.clear();
      cssScene.clear();
      renderer.dispose();
      host.replaceChildren();
      navigateRef.current = () => {};
    };
  }, []);

  return (
    <div className="studio-demo">
      <div ref={hostRef} className="studio-scene" />
      <header className="studio-header">
        <div><span className="studio-eyebrow">CARL.ROCKS / EXPERIMENT 01</span><h1>A little more dimension.</h1><p>Your world, through a different lens.</p></div>
        <Link to="/" className="studio-standard">Standard website ↗</Link>
      </header>
      {!loaded && <div className="studio-loading" role="status"><span>{error ? 'Unable to load the studio' : 'Setting the scene…'}</span><p>{error || `${progress}% · Loading room and textures`}</p>{error && <button onClick={() => window.location.reload()}>Try again</button>}</div>}
      <footer className="studio-footer">
        <p className="studio-hint">{view === 'screen' ? 'Use the website inside the monitor. Escape to step back.' : 'Drag to look around · Scroll or pinch to zoom'}</p>
        <nav className="studio-views" aria-label="Studio camera views">
          {(['room', 'desk', 'screen'] as const).map((item, index) => <button key={item} disabled={!loaded || !!error} aria-pressed={view === item} onClick={() => navigateRef.current(item)}><span>0{index + 1}</span>{item === 'room' ? 'The room' : item === 'desk' ? 'The desk' : 'Use computer'}</button>)}
        </nav>
        <p className="studio-credit">Prototype · Room assets by <a href="https://github.com/henryjeff/portfolio-website" target="_blank" rel="noreferrer">Henry Heffernan</a> · <a href={`${ASSETS}/LICENSE.txt`} target="_blank" rel="noreferrer">License</a></p>
      </footer>
    </div>
  );
}
