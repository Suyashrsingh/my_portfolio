"use client";

import { useEffect, useRef } from "react";

const tools = [
  "AWS",
  "Terraform",
  "Docker",
  "Ansible",
  "Linux",
  "Kubernetes",
  "GitHub Actions",
  "CloudWatch",
  "Nginx",
  "CI/CD",
];

export default function ToolNameStream() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const pointerTarget = container?.parentElement;
    if (!container || !pointerTarget || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const portrait = pointerTarget.querySelector<HTMLElement>(".portrait-depth");
    const onPointerMove = (event: PointerEvent) => {
      const bounds = pointerTarget.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      portrait?.style.setProperty("--portrait-tilt-x", `${x * 7}deg`);
      portrait?.style.setProperty("--portrait-tilt-y", `${y * -4}deg`);
    };
    const onPointerLeave = () => {
      portrait?.style.setProperty("--portrait-tilt-x", "0deg");
      portrait?.style.setProperty("--portrait-tilt-y", "0deg");
    };

    pointerTarget.addEventListener("pointermove", onPointerMove, { passive: true });
    pointerTarget.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      pointerTarget.removeEventListener("pointermove", onPointerMove);
      pointerTarget.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="scene-layer" ref={containerRef} aria-hidden="true">
      <div className="tool-stream">
        {tools.map((tool) => <span className="tool-label" key={tool}>{tool}</span>)}
      </div>
    </div>
  );
}
