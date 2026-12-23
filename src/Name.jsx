import { useEffect, useRef } from "react";

const REST = 100; // letter width at rest, in %
const WIDE = 125; // letter width under the pointer
const REACH = 1.6; // how far the effect spreads, in multiples of the font size

// The name in large type. Letters widen as the pointer passes over them.
// Touch, small screens and reduced-motion settings get the same type, standing still.
export default function Name({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const heading = ref.current;
    const area = heading.closest("header");
    const canHover = matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 901px)"
    );
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const letters = [...heading.querySelectorAll("[data-letter]")];
    let centres = null;
    let frame = 0;

    const rest = () => {
      cancelAnimationFrame(frame);
      letters.forEach((letter) => (letter.style.fontStretch = ""));
    };
    // Positions are measured at rest, so moving letters never chase the pointer.
    const forget = () => {
      rest();
      centres = null;
    };
    const measure = () =>
      letters.map((letter) => {
        const box = letter.getBoundingClientRect();
        return [box.left + box.width / 2, box.top + box.height / 2 + scrollY];
      });

    const move = (event) => {
      if (!canHover.matches || calm.matches) return;
      centres ??= measure();
      const { clientX, clientY } = event;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const reach = parseFloat(getComputedStyle(heading).fontSize) * REACH;
        letters.forEach((letter, i) => {
          const [x, y] = centres[i];
          const distance = Math.hypot(clientX - x, clientY + scrollY - y);
          const pull = Math.max(0, 1 - distance / reach);
          letter.style.fontStretch = `${REST + (WIDE - REST) * pull}%`;
        });
      });
    };

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", rest);
    addEventListener("resize", forget);
    return () => {
      forget();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", rest);
      removeEventListener("resize", forget);
    };
  }, []);

  return (
    <h1 ref={ref} aria-label={children}>
      {children.split(" ").map((word) => (
        <span key={word} className="word" aria-hidden="true">
          {[...word].map((letter, i) => (
            <span key={i} data-letter>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
