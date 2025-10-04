"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Satellite3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    // Satellite Body
    const bodyGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.8, roughness: 0.4 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    scene.add(body);

    // Solar Panels
    const panelGeometry = new THREE.BoxGeometry(3, 1, 0.1);
    const panelMaterial = new THREE.MeshStandardMaterial({ color: 0x0a2a4a, metalness: 0.5, roughness: 0.2 });
    
    const panel1 = new THREE.Mesh(panelGeometry, panelMaterial);
    panel1.position.x = 2.25;
    body.add(panel1);

    const panel2 = new THREE.Mesh(panelGeometry, panelMaterial);
    panel2.position.x = -2.25;
    body.add(panel2);
    
    // Antenna
    const antennaGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1, 8);
    const antennaMaterial = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 1, roughness: 0.5 });
    const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
    antenna.position.y = 1.25;
    body.add(antenna);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);
    
    const pointLight2 = new THREE.PointLight(0x5A9BD5, 2);
    pointLight2.position.set(-5, -5, -2);
    scene.add(pointLight2);

    let animationFrameId: number;

    const handleMouseMove = (event: MouseEvent) => {
        const rect = currentMount.getBoundingClientRect();
        mouse.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };
    currentMount.addEventListener('mousemove', handleMouseMove);


    // Animation loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smoothly rotate the satellite towards the mouse position
      const targetRotationY = mouse.current.x * 0.5;
      const targetRotationX = mouse.current.y * 0.5;
      body.rotation.y += (targetRotationY - body.rotation.y) * 0.05;
      body.rotation.x += (targetRotationX - body.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
        if(currentMount){
            const width = currentMount.clientWidth;
            const height = currentMount.clientHeight;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        }
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      currentMount.removeEventListener('mousemove', handleMouseMove);
      if(animationFrameId) cancelAnimationFrame(animationFrameId);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full cursor-grab" />;
}
