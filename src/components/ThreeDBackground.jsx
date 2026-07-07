import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";

const courses = [
  { title: "Dance Salsa", progress: 64, color: "#FFB6C1" },
  { title: "Learn Spanish", progress: 10, color: "#C89BFF" },
  { title: "Read E-Book", progress: 30, color: "#FFE4E1" },
  { title: "Learn Gardening", progress: 40, color: "#C89BFF" },
  { title: "UX Design", progress: 12, color: "#E0E0E0" },
  { title: "Piano 101", progress: 5, color: "#7CD4FD" },
  { title: "Vegan Cooking", progress: 22, color: "#FFB6C1" },
  { title: "Pottery Basics", progress: 8, color: "#E0E0E0" },
  { title: "Crypto Trading", progress: 45, color: "#FFE070" },
  { title: "Watercolor", progress: 15, color: "#7CD4FD" },
];

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

function FloatingCard({
  initialX,
  speed,
  phase,
  depth,
  rotDrift,
  data,
  scrollProgress,
}) {
  const ref = useRef(null);
  const topY = 14;
  const bottomY = -15;

  useFrame(() => {
    if (!ref.current) return;
    const g = ((scrollProgress * (1.45 + speed) + phase) % 1);
    const yPos = topY - g * (topY - bottomY);
    const zPos = -(g * depth);
    const sway = Math.sin((g + phase) * Math.PI * 2) * 0.35;

    let opacityFactor = 1;
    if (g < 0.15) opacityFactor = g / 0.15;
    else if (g > 0.85) opacityFactor = (1 - g) / 0.15;

    const fadeIn = clamp((scrollProgress - 0.02) / 0.22, 0, 1);
    const distanceFactor = clamp(1 - Math.abs(yPos) / 3.4, 0, 1);
    const blurAmount = distanceFactor * 7.5;
    const finalOpacity = opacityFactor * fadeIn * (0.82 - distanceFactor * 0.36);

    ref.current.position.set(initialX + sway, yPos, zPos);
    ref.current.rotation.z = (g - 0.5) * rotDrift;
    ref.current.rotation.x = g * 0.55;

    const child = ref.current.children[0];
    if (child && child.element) {
      const scale = 1 - g * 0.45;
      child.element.style.opacity = String(finalOpacity);
      child.element.style.transform = `translate3d(-50%, -50%, 0) scale(${scale})`;
      child.element.style.filter = `blur(${blurAmount}px)`;
    }
  });

  return (
    <group ref={ref}>
      <Html center transform pointerEvents="none" zIndexRange={[6, 0]}>
        <div className="w-[170px] h-[56px] md:w-[220px] md:h-[70px] bg-white rounded-lg shadow-[0_4px_30px_rgba(0,0,0,0.5)] overflow-hidden flex items-center border border-black/10 backface-hidden">
          <div
            className="absolute top-0 left-0 h-full z-0 opacity-40"
            style={{ width: `${data.progress}%`, backgroundColor: data.color }}
          />
          <div className="relative z-10 px-4 w-full flex flex-col justify-center h-full">
            <span className="font-barlow font-black uppercase text-xl leading-none text-black mb-0.5 whitespace-nowrap">
              {data.title}
            </span>
            <span className="font-inter font-bold text-[10px] uppercase tracking-wider text-black/60">
              {data.progress}% Completed
            </span>
          </div>
        </div>
      </Html>
    </group>
  );
}

export default function Scene3D({ scrollProgress }) {
  const { viewport } = useThree();
  const width = viewport.width;

  const items = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        data: courses[i % courses.length],
        initialX: (Math.random() - 0.5) * width * 0.95,
        speed: 0.6 + Math.random() * 0.7,
        phase: Math.random(),
        depth: 12 + Math.random() * 8,
        rotDrift: 0.45 + Math.random() * 0.85,
      })),
    [width]
  );

  return (
    <>
      <ambientLight intensity={1} />
      <fog attach="fog" args={["#0B0B0D", 5, 25]} />
      {items.map((item, i) => (
        <FloatingCard key={i} {...item} scrollProgress={scrollProgress} />
      ))}
    </>
  );
}
