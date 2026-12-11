import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function PlaneCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Build 3D Origami Paper Plane geometry
    const planeGroup = new THREE.Group();

    const wingGeo = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      // Left top wing
      0, 0, 1.5,
      -1.35, 0.12, -1.1,
      -0.18, 0.02, -0.9,
      // Right top wing
      0, 0, 1.5,
      0.18, 0.02, -0.9,
      1.35, 0.12, -1.1,
      // Left keel
      0, 0, 1.5,
      -0.18, 0.02, -0.9,
      0, -0.45, -1.0,
      // Right keel
      0, 0, 1.5,
      0, -0.45, -1.0,
      0.18, 0.02, -0.9,
    ]);
    wingGeo.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    wingGeo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      color: 0xbae8e8,
      emissive: 0x102a2e,
      roughness: 0.32,
      metalness: 0.2,
      side: THREE.DoubleSide,
    });
    const planeMesh = new THREE.Mesh(wingGeo, mat);

    const wireMat = new THREE.LineBasicMaterial({
      color: 0x34a3a3,
      transparent: true,
      opacity: 0.85,
    });
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(wingGeo), wireMat);

    planeGroup.add(planeMesh);
    planeGroup.add(wire);
    planeGroup.scale.set(0.65, 0.65, 0.65);
    scene.add(planeGroup);

    // Ambient starry particles
    const starGeo = new THREE.BufferGeometry();
    const starCount = 120;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 20;
      starPos[i + 1] = (Math.random() - 0.5) * 14;
      starPos[i + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x34a3a3,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const light1 = new THREE.DirectionalLight(0xffffff, 1.2);
    light1.position.set(4, 6, 5);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x8a49ff, 1.3, 25);
    light2.position.set(-4, -2, 3);
    scene.add(light2);

    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);

    const mouse = { x: 0, y: 0 };
    let scrollPct = 0;
    let rafId = 0;

    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollPct = max > 0 ? window.scrollY / max : 0;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      const targetX = Math.sin(scrollPct * Math.PI * 3.2) * 3.1 + mouse.x * 0.7;
      const targetY = Math.cos(scrollPct * Math.PI * 2.4) * 1.4 + mouse.y * 0.45 + Math.sin(t * 1.4) * 0.14;
      const targetZ = Math.sin(scrollPct * Math.PI * 2) * 1.2;

      planeGroup.position.x += (targetX - planeGroup.position.x) * 0.05;
      planeGroup.position.y += (targetY - planeGroup.position.y) * 0.05;
      planeGroup.position.z += (targetZ - planeGroup.position.z) * 0.05;

      const bankZ = (planeGroup.position.x - targetX) * 0.45;
      planeGroup.rotation.z += (bankZ - planeGroup.rotation.z) * 0.08;
      planeGroup.rotation.y = Math.cos(scrollPct * Math.PI * 3.2) * 0.55 + Math.PI * 0.12;
      planeGroup.rotation.x = Math.sin(t * 1.2) * 0.12 + 0.18;

      stars.rotation.y = t * 0.02 + scrollPct * 0.6;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return <canvas id="plane-canvas" ref={canvasRef} aria-hidden="true" />;
}
