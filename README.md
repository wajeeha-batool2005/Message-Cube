# 🎁 Message 3D Cube – Eid Mubarak Animation

## 📌 Project Overview

Message 3D Cube is a web-based 3D animation project built using React and Three.js. It features a rotating 3D cube that gradually opens its six faces to reveal a floating **"Eid Mubarak✨"** greeting message.

The project demonstrates 3D object creation, animation, rotation, transparency, and texture mapping in a browser environment.

## ✨ Features

- **3D Cube Creation:** Creates a cube using six individual rectangular faces.
- **Rotating Animation:** The cube rotates along the X and Y axes before opening.
- **Opening Animation:** All six cube faces move outward to create an opening effect.
- **Eid Mubarak Message:** Displays a yellow, italicized Eid Mubarak greeting when the cube opens.
- **Canvas Texture:** Uses HTML Canvas to create the greeting text as a texture.
- **Fade-Out Effect:** The cube gradually fades away while the greeting message remains visible.
- **Responsive Rendering:** Adjusts the camera and renderer dimensions when the browser window is resized.
- **Black Background:** Provides a simple black background to highlight the 3D animation.

## ⚙️ How It Works

1. The application initializes a Three.js scene with a black background.
2. A perspective camera and WebGL renderer are created to display the 3D environment.
3. Six individual plane geometries are positioned and rotated to form a cube.
4. Ambient lighting is added to illuminate the cube.
5. The cube initially rotates along its X and Y axes.
6. After the initial rotation, all six faces gradually move outward.
7. As the cube opens, the floating **Eid Mubarak✨** message becomes visible.
8. After the opening animation, the cube gradually fades out while the greeting message remains on the screen.

## 🛠️ Technologies Used

- **React 19:** Builds the application interface and manages the animation component.
- **Three.js:** Creates and renders the 3D scene, cube, camera, materials, and animations.
- **JavaScript (ES6+):** Implements animation logic and scene management.
- **HTML5 Canvas:** Generates the Eid Mubarak text texture.
- **CSS3:** Styles the application and provides the black background.
- **Vite:** Provides the development server and production build tools.
- **WebGL:** Renders the 3D graphics in the browser.

## 🚀 How to Run the Project

### Prerequisites
- Node.js installed on your system.
- npm (Node Package Manager).

### Installation

1. Clone this repository:

```bash
git clone https://github.com/wajeeha-batool2005/Message-Cube
```

4. Open the project folder in Visual Studio Code.
5. Open the integrated terminal.
6. Install the project dependencies:

```bash
npm install
```

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL provided by Vite in your browser (usually `http://localhost:5173/`).

## 🎯 Learning Objectives

- Understand the fundamentals of 3D graphics in web development.
- Learn how to create and manipulate 3D objects using Three.js.
- Understand scene, camera, renderer, geometry, and materials.
- Explore object rotation, positioning, and animation using JavaScript.
- Learn how to apply Canvas textures to 3D objects.
- Understand transparency and fade-out effects.
- Integrate Three.js animations into React components.

## 🎨 Project Purpose

The purpose of this project is to demonstrate interactive 3D animation techniques in modern web development through a creative Eid greeting. It combines React and Three.js to transform a simple cube into an animated greeting experience.
