"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

function normalizeItem(item) {
  if (typeof item === "string") return { label: item, href: null };
  return { label: item.label, href: item.href ?? null };
}

export default function OptionWheel({
  items = [],
  defaultSelected = 0,
  textColor = "#8c857b",
  activeColor = "#f4f0eb",
  side = "left",
  fontSize = 1.8,
  spacing = 1.2,
  curve = 1,
  tilt = 6,
  blur = 2,
  fade = 0.28,
  smoothing = 250,
  inset = 64,
  loop = false,
  draggable = true,
  soundUrl,
  soundVolume = 0.4,
  onChange,
}) {
  const router = useRouter();
  const normalized = useMemo(() => items.map(normalizeItem), [items]);
  const count = normalized.length;

  const [selected, setSelected] = useState(
    Math.min(Math.max(defaultSelected, 0), Math.max(count - 1, 0))
  );

  const audioRef = useRef(null);
  const wheelLockRef = useRef(0);
  const dragRef = useRef({ active: false, startY: 0 });

  useEffect(() => {
    if (!soundUrl) return;
    audioRef.current = new Audio(soundUrl);
    audioRef.current.volume = soundVolume;
  }, [soundUrl, soundVolume]);

  const playSound = useCallback(() => {
    if (!audioRef.current) return;
    try {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    } catch {
      /* ignore autoplay restrictions */
    }
  }, []);

  const goTo = useCallback(
    (nextIndex) => {
      if (count === 0) return;
      let idx = nextIndex;
      if (loop) {
        idx = ((idx % count) + count) % count;
      } else {
        idx = Math.min(Math.max(idx, 0), count - 1);
      }
      setSelected((prev) => {
        if (prev === idx) return prev;
        playSound();
        onChange?.(idx, normalized[idx]?.label);
        return idx;
      });
    },
    [count, loop, normalized, onChange, playSound]
  );

  const step = useCallback((dir) => goTo(selected + dir), [goTo, selected]);

  const handleWheel = useCallback(
    (e) => {
      e.preventDefault();
      const now = Date.now();
      if (now - wheelLockRef.current < smoothing) return;
      wheelLockRef.current = now;
      step(e.deltaY > 0 ? 1 : -1);
    },
    [smoothing, step]
  );

  const handlePointerDown = useCallback(
    (e) => {
      if (!draggable) return;
      dragRef.current = { active: true, startY: e.clientY };
    },
    [draggable]
  );

  const handlePointerMove = useCallback(
    (e) => {
      if (!draggable || !dragRef.current.active) return;
      const delta = e.clientY - dragRef.current.startY;
      if (Math.abs(delta) > 32) {
        step(delta > 0 ? -1 : 1);
        dragRef.current.startY = e.clientY;
      }
    },
    [draggable, step]
  );

  const handlePointerUp = useCallback(() => {
    dragRef.current.active = false;
  }, []);

  const handleItemClick = useCallback(
    (idx, href) => {
      if (idx !== selected) {
        goTo(idx);
        return;
      }
      if (href) router.push(href);
    },
    [goTo, router, selected]
  );

  const isLeft = side === "left";

  return (
    <div
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="relative h-full select-none touch-none"
      style={{ width: "100%", cursor: draggable ? "grab" : "default" }}
    >
      <div
        className="absolute top-1/2 -translate-y-1/2 w-full"
        style={{
          [isLeft ? "left" : "right"]: `${inset}px`,
          textAlign: isLeft ? "left" : "right",
        }}
      >
        {normalized.map((item, idx) => {
          const diff = idx - selected;
          const absDiff = Math.abs(diff);
          // bigger vertical gap between titles
          const translateY = diff * spacing * fontSize * 26;
          // rotate around the edge-anchored point so items fan/curl
          // hugging the screen edge, instead of sliding sideways
          const rotate = diff * tilt * (isLeft ? 1 : -1) * curve;
          const opacity = Math.max(0, 1 - absDiff * fade);
          const blurAmount = Math.min(absDiff * blur, 10);
          const scale = Math.max(1 - absDiff * 0.08, 0.62);

          return (
            <div
              key={idx}
              onClick={() => handleItemClick(idx, item.href)}
              className="absolute w-full whitespace-nowrap cursor-pointer"
              style={{
                [isLeft ? "left" : "right"]: 0,
                top: 0,
                transformOrigin: isLeft ? "0% 50%" : "100% 50%",
                transform: `translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                transition: `transform ${smoothing}ms cubic-bezier(0.22,1,0.36,1), opacity ${smoothing}ms ease, filter ${smoothing}ms ease, color ${smoothing}ms ease`,
                opacity,
                filter: `blur(${blurAmount}px)`,
                color: diff === 0 ? activeColor : textColor,
                fontSize: `${fontSize}rem`,
                fontFamily: "var(--font-serif)",
                fontStyle: diff === 0 ? "italic" : "normal",
                letterSpacing: "0.01em",
                zIndex: 100 - absDiff,
              }}
            >
              {item.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}