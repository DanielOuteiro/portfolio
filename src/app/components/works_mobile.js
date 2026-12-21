"use client";

import * as THREE from "three";
import { Suspense, useDeferredValue, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Image, ScrollControls, Scroll, useScroll, useTexture } from "@react-three/drei";
import { proxy, useSnapshot } from "valtio";

const damp = THREE.MathUtils.damp;
const material = new THREE.LineBasicMaterial({ color: "black" });
const geometry = new THREE.BufferGeometry().setFromPoints([
  new THREE.Vector3(0, -0.5, 0),
  new THREE.Vector3(0, 0.5, 0),
]);
const state = proxy({
  clicked: null,
  urls: [8, 0, 1, 2, 3, 4, 5, 6, 7].map((u) => `/works/desktop/${u}-min.webp`),
  openUrls: [8, 0, 1, 2, 3, 4, 5, 6, 7].map(
    (u) => `/works/mobile/${u}_open_mobile-min.webp`
  ),
});

function Minimap() {
  const ref = useRef();
  const scroll = useScroll();
  const { urls } = useSnapshot(state);
  const { height } = useThree((state) => state.viewport);
  useFrame((state, delta) => {
    ref.current.children.forEach((child, index) => {
      const y = scroll.curve(
        index / urls.length - 1.5 / urls.length,
        4 / urls.length
      );
      child.scale.y = damp(child.scale.y, 0.1 + y / 6, 8, 8, delta);
    });
  });
  return (
    <group ref={ref}>
      {urls.map((_, i) => (
        <line
          key={i}
          geometry={geometry}
          material={material}
          position={[i * 0.06 - urls.length * 0.03, -height / 2 + 0.6, 0]}
        />
      ))}
    </group>
  );
}

function Item({ index, position, scale, c = new THREE.Color(), ...props }) {
  const ref = useRef();
  const scroll = useScroll();
  const { clicked, urls, openUrls } = useSnapshot(state);
  const [hovered, hover] = useState(false);
  const click = () => {
    if (clicked === index) {
      state.clicked = null; // Close the opened image
    } else {
      state.clicked = index; // Open the clicked image
    }
  };
  const over = () => {
    hover(true);
    useTexture.preload(openUrls[index]);
  };
  const imageUrl = useDeferredValue(clicked === index ? openUrls[index] : urls[index]);
  const out = () => hover(false);
  useFrame((state, delta) => {
    const y = scroll.curve(
      index / urls.length - 1.5 / urls.length,
      4 / urls.length
    );
    ref.current.material.scale[1] = ref.current.scale.y = damp(
      ref.current.scale.y,
      clicked === index ? 6 : 4 + y,
      8,
      delta
    );
    ref.current.material.scale[0] = ref.current.scale.x = damp(
      ref.current.scale.x,
      clicked === index ? 3 : scale[0],
      6,
      delta
    );
    if (clicked !== null && index < clicked)
      ref.current.position.x = damp(
        ref.current.position.x,
        position[0] - 2,
        6,
        delta
      );
    if (clicked !== null && index > clicked)
      ref.current.position.x = damp(
        ref.current.position.x,
        position[0] + 2,
        6,
        delta
      );
    if (clicked === null || clicked === index)
      ref.current.position.x = damp(
        ref.current.position.x,
        position[0],
        6,
        delta
      );
    //ref.current.material.grayscale = damp(ref.current.material.grayscale, hovered || clicked === index ? 0 : Math.max(0, 1 - y), 6, delta)
    ref.current.material.color.lerp(
      c.set(hovered || clicked === index ? "white" : "#F4F4F4"),
      hovered ? 0.3 : 0.1
    );
  });
  return (
    <Image
      ref={ref}
      {...props}
      position={position}
      scale={scale}
      onClick={click}
      onPointerOver={over}
      onPointerOut={out}
      url={imageUrl}
    />
  );
}

function Items({ w = 1.5, gap = 0.35 }) {
  const { urls } = useSnapshot(state);
  const { width } = useThree((state) => state.viewport);
  const xW = w + gap;
  return (
    <ScrollControls
      horizontal
      damping={0.1}
      pages={(width - xW + urls.length * xW) / width}
    >
      <Minimap />
      <Scroll>
        {urls.map((url, i) => (
          <Suspense key={url} fallback={null}>
            <Item index={i} position={[i * xW, 0, 0]} scale={[w, 4, 1]} url={url} />
          </Suspense>
        ))}
      </Scroll>
    </ScrollControls>
  );
}

export const WorksMobile = () => (
  <Canvas
    style={{ height: "100vh" }}
    gl={{ antialias: true, toneMapping: THREE.NoToneMapping }}
    onPointerMissed={() => (state.clicked = null)}
  >
    <Items />
  </Canvas>
);

export default WorksMobile;
