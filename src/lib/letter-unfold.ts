// Folded paper letter that opens on scroll.
// Adapted from paper.js in github.com/Sekwaticode/nvg8-scroll-animation
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { backFragmentShader, frontFragmentShader, vertexShader } from "./letter-shaders";

const LAYER_GAP = 1;
const BACK_BLEED = 2;
const FOLDED_ANGLE = -Math.PI;
const UNFOLD_DURATION = 0.75;
const UNFOLD_EASE = "power2.inOut";
const STEP_LABELS = ["folded", "firstOpen", "open"];
const SECOND_FOLD_AT = 0.2;

/** Draws the letter's text exactly where the browser laid it out. */
function drawLetter(letter: HTMLElement, rect: DOMRect, scale: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(rect.width * scale);
  canvas.height = Math.round(rect.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");

  ctx.scale(scale, scale);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, rect.width, rect.height);

  const walker = document.createTreeWalker(letter, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const style = getComputedStyle(node.parentElement!);
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.fillStyle = style.color;
    for (const word of node.data.matchAll(/\S+/g)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const box = range.getBoundingClientRect();
      const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ctx.measureText(word[0]);
      const baseline = box.top - rect.top + (box.height - up - down) / 2 + up;
      ctx.fillText(word[0], box.left - rect.left, baseline);
    }
  }
  return canvas;
}

/** Replaces `letter` with a 3D copy inside `section`. Returns a cleanup function. */
export function mountLetter(section: HTMLElement, letter: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);

  const dpr = Math.min(window.devicePixelRatio, 2);
  const letterRect = letter.getBoundingClientRect();
  const sectionRect = section.getBoundingClientRect();
  const { width: letterWidth, height: letterHeight } = letterRect;
  const { width: viewWidth, height: viewHeight } = sectionRect;

  // Throws when WebGL is unavailable; the caller then keeps the plain letter.
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(dpr);
  renderer.setSize(viewWidth, viewHeight);
  renderer.domElement.setAttribute("aria-hidden", "true");
  Object.assign(renderer.domElement.style, {
    position: "absolute",
    top: "0",
    left: "0",
    pointerEvents: "none",
  });

  const texture = new THREE.CanvasTexture(drawLetter(letter, letterRect, dpr));
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const frontMaterial = new THREE.ShaderMaterial({
    uniforms: { uTexture: { value: texture } },
    vertexShader,
    fragmentShader: frontFragmentShader,
  });
  const backMaterial = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader: backFragmentShader,
  });

  const panelHeight = letterHeight / 3;
  const backGeometry = new THREE.PlaneGeometry(
    letterWidth + BACK_BLEED * 2,
    panelHeight + BACK_BLEED * 2
  );
  const geometries: THREE.BufferGeometry[] = [backGeometry];

  const createPanel = (index: number) => {
    const geometry = new THREE.PlaneGeometry(letterWidth, panelHeight);
    geometries.push(geometry);
    const uvs = geometry.attributes.uv;
    const vMin = 1 - (index + 1) / 3;
    for (let i = 0; i < uvs.count; i++) uvs.setY(i, vMin + uvs.getY(i) / 3);

    const back = new THREE.Mesh(backGeometry, backMaterial);
    back.rotation.y = Math.PI;
    return new THREE.Group().add(new THREE.Mesh(geometry, frontMaterial), back);
  };

  const scene = new THREE.Scene();
  const paper = new THREE.Group();
  paper.position.set(
    letterRect.left + letterWidth / 2 - (sectionRect.left + viewWidth / 2),
    sectionRect.top + viewHeight / 2 - (letterRect.top + letterHeight / 2),
    0
  );
  scene.add(paper);

  const topPanel = createPanel(0);
  topPanel.position.y = letterHeight / 2 - panelHeight / 2;
  const topFold = new THREE.Group();
  topFold.position.y = letterHeight / 2 - panelHeight;
  paper.add(topPanel, topFold);

  const middlePanel = createPanel(1);
  middlePanel.position.y = -panelHeight / 2;
  const bottomFold = new THREE.Group();
  bottomFold.position.y = -panelHeight;
  topFold.add(middlePanel, bottomFold);

  const bottomPanel = createPanel(2);
  bottomPanel.position.y = -panelHeight / 2;
  bottomFold.add(bottomPanel);

  topFold.rotation.x = FOLDED_ANGLE;
  bottomFold.rotation.x = FOLDED_ANGLE;

  const camera = new THREE.PerspectiveCamera();
  const cameraDistance = letterHeight * 1.5;
  const near = cameraDistance * 0.3;
  const far = cameraDistance * 2;

  let lastFrame = "";
  const render = () => {
    const rect = section.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;

    // Keep the eye level with the viewport so the perspective follows the scroll.
    const eyeY = THREE.MathUtils.clamp(
      rect.top + viewHeight / 2 - window.innerHeight / 2,
      -viewHeight / 2,
      viewHeight / 2
    );
    // Nothing moved since the last frame, so what's on screen is still right.
    const frame = `${eyeY}|${topFold.rotation.x}|${bottomFold.rotation.x}`;
    if (frame === lastFrame) return;
    lastFrame = frame;

    camera.position.set(0, eyeY, cameraDistance);
    const s = near / cameraDistance;
    camera.projectionMatrix.makePerspective(
      (-viewWidth / 2) * s,
      (viewWidth / 2) * s,
      (viewHeight / 2 - eyeY) * s,
      (-viewHeight / 2 - eyeY) * s,
      near,
      far
    );
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

    // Separate the stacked sheets slightly so they don't flicker through each other.
    const topAmount = topFold.rotation.x / FOLDED_ANGLE;
    middlePanel.position.z = -LAYER_GAP * 2 * topAmount;
    bottomFold.position.z = -LAYER_GAP * 2 * topAmount;
    bottomPanel.position.z = (-LAYER_GAP * bottomFold.rotation.x) / FOLDED_ANGLE;

    renderer.render(scene, camera);
  };

  const unfold = gsap
    .timeline({ paused: true })
    .addLabel("folded")
    .to(topFold.rotation, { x: 0, duration: UNFOLD_DURATION, ease: UNFOLD_EASE })
    .addLabel("firstOpen")
    .to(bottomFold.rotation, { x: 0, duration: UNFOLD_DURATION, ease: UNFOLD_EASE })
    .addLabel("open");

  let step = 0;
  let tween: gsap.core.Tween | undefined;
  const onProgress = (progress: number) => {
    const next = progress > SECOND_FOLD_AT ? 2 : progress > 0 ? 1 : 0;
    if (next === step) return;
    step = next;
    tween?.kill();
    tween = unfold.tweenTo(STEP_LABELS[next]);
  };

  const trigger = ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: "75% top",
    onUpdate: (self) => onProgress(self.progress),
  });
  onProgress(trigger.progress);

  section.appendChild(renderer.domElement);
  // Transparent, not hidden: screen readers and text selection still work.
  letter.style.opacity = "0";
  gsap.ticker.add(render);

  return () => {
    gsap.ticker.remove(render);
    trigger.kill();
    tween?.kill();
    unfold.kill();
    letter.style.opacity = "";
    renderer.domElement.remove();
    geometries.forEach((g) => g.dispose());
    frontMaterial.dispose();
    backMaterial.dispose();
    texture.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
