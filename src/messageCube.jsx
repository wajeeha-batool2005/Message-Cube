import { useEffect, useRef } from "react";
import * as THREE from "three";

const MessageCube = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      70,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 6;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Lights
    // const light = new THREE.PointLight(0xffffff, 1);
    // light.position.set(5, 5, 5);
    // scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    // Cube Group
    const cubeGroup = new THREE.Group();
    scene.add(cubeGroup);

    // Material
    const createMaterial = () =>
      new THREE.MeshStandardMaterial({
        color: 0x8b4513,
        side: THREE.DoubleSide,
        transparent: true,
      });

    const size = 2;
    const faces = [];

    const createFace = (x, y, z, rx, ry) => {
      const geo = new THREE.PlaneGeometry(size, size);
      const mesh = new THREE.Mesh(geo, createMaterial());
      mesh.position.set(x, y, z);
      mesh.rotation.set(rx, ry, 0);
      cubeGroup.add(mesh);
      faces.push(mesh);
    };

    // Create all 6 faces
    createFace(0, 0, 1, 0, 0); // front
    createFace(0, 0, -1, 0, Math.PI); // back
    createFace(1, 0, 0, 0, Math.PI / 2); // right
    createFace(-1, 0, 0, 0, -Math.PI / 2); // left
    createFace(0, 1, 0, -Math.PI / 2, 0); // top
    createFace(0, -1, 0, Math.PI / 2, 0); // bottom

    // 🎉 Eid Mubarak Text — updated floating style
    const canvas = document.createElement("canvas");
    canvas.width = 1024; // wider canvas for better aspect
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "transparent"; // transparent bg
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "yellow";
    ctx.font = "italic 80px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Eid Mubarak✨", canvas.width / 2, canvas.height / 2);

    const texture = new THREE.CanvasTexture(canvas);
    const textMaterial = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
    });

    const textMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 1.5), // adjusted size
      textMaterial
    );
    textMesh.visible = false; // initially hidden
    textMesh.position.set(0, 0, 0);
    scene.add(textMesh);

    // Animation
    let time = 0;
    let openProgress = 1;
    let fadeOut = false;
    let opacity = 1;

    const animate = () => {
      requestAnimationFrame(animate);

      // Rotate cube before opening
      if (time < 2) {
        cubeGroup.rotation.x += 0.01;
        cubeGroup.rotation.y += 0.01;
      }

      // OPEN CUBE
      if (time > 2 && openProgress < 3) {
        openProgress += 0.03;

        faces[0].position.z = openProgress;
        faces[1].position.z = -openProgress;
        faces[2].position.x = openProgress;
        faces[3].position.x = -openProgress;
        faces[4].position.y = openProgress;
        faces[5].position.y = -openProgress;

        textMesh.visible = true; // show text when cube opens
      }

      // FADE OUT CUBE — text remains
      if (time > 5) {
        fadeOut = true;
        opacity -= 0.02;
        faces.forEach((face) => {
          face.material.opacity = opacity;
        });
        if (opacity <= 0) cubeGroup.visible = false;
      }

      time += 0.02;
      renderer.render(scene, camera);
    };

    animate();

    // Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef}></div>;
};

export default MessageCube;