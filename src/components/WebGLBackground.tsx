import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface WebGLBackgroundProps {
  className?: string;
}

/**
 * WebGL Background Component
 * Creates an interactive background with mouse-following gradient effects
 * Uses Three.js for WebGL rendering with custom shaders
 */
const WebGLBackground: React.FC<WebGLBackgroundProps> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ===== THREE.JS SCENE SETUP =====
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75, 
      window.innerWidth / window.innerHeight, 
      0.1, 
      1000
    );
    const renderer = new THREE.WebGLRenderer({ 
      canvas, 
      antialias: true, 
      alpha: true 
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // ===== MOUSE TRACKING =====
    const mouse = new THREE.Vector2(0.5, 0.5);

    // ===== SHADER MATERIAL =====
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        u_time: { value: 0.0 },
        u_mouse: { value: mouse },
        u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      },
      vertexShader: `
        void main() {
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform vec2 u_resolution;

        // Noise functions for texture generation
        float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
        }

        float noise(vec2 st) {
          vec2 i = floor(st);
          vec2 f = fract(st);
          float a = random(i);
          float b = random(i + vec2(1.0, 0.0));
          float c = random(i + vec2(0.0, 1.0));
          float d = random(i + vec2(1.0, 1.0));
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
        }

        void main() {
          vec2 uv = gl_FragCoord.xy / u_resolution.xy;
          
          // Aspect ratio correction for circular effects
          vec2 aspectCorrectedUv = uv;
          float aspectRatio = u_resolution.x / u_resolution.y;
          if (aspectRatio > 1.0) {
            aspectCorrectedUv.x = (uv.x - 0.5) * aspectRatio + 0.5;
          } else {
            aspectCorrectedUv.y = (uv.y - 0.5) / aspectRatio + 0.5;
          }

          // Calculate distance from mouse position
          float dist = distance(aspectCorrectedUv, u_mouse);
          
          // Create reveal effect with subtle falloff across entire screen
          float reveal = 1.0 - smoothstep(0.0, 1.0, dist);
          
          // Add procedural noise for texture
          float n = noise(uv * 10.0 + u_time * 0.5);
          
          // Project color palette
          vec3 color1 = vec3(0.227, 0.380, 0.525); // #3a6186 - Blue
          vec3 color2 = vec3(0.537, 0.145, 0.306); // #89254e - Purple
          vec3 color3 = vec3(0.039, 0.039, 0.039); // #0a0a0a - Dark background
          
          // Mix colors based on position, noise, and reveal effect
          vec3 color = mix(
            color3, 
            mix(color1, color2, uv.x + n * 0.1), 
            reveal * 0.8
          );
          
          // Add sparkle effect for visual interest
          float sparkle = step(0.98, random(uv + u_time * 0.1)) * reveal;
          color += sparkle * 0.5;
          
          gl_FragColor = vec4(color, reveal * 0.8);
        }
      `,
      transparent: true,
    });

    const plane = new THREE.Mesh(geometry, material);
    scene.add(plane);
    camera.position.z = 1;

    // ===== EVENT HANDLERS =====
    
    // Mouse movement with precise canvas-relative coordinates
    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (event.clientX - rect.left) / rect.width;
      mouse.y = 1.0 - (event.clientY - rect.top) / rect.height; // Invert Y for WebGL
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    // Window resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      material.uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // ===== ANIMATION LOOP =====
    const animate = () => {
      requestAnimationFrame(animate);
      if (material.uniforms.u_time) {
        material.uniforms.u_time.value += 0.01;
      }
      renderer.render(scene, camera);
    };
    animate();

    // ===== CLEANUP =====
    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} />;
};

export default WebGLBackground;

