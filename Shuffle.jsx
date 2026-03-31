import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./Shuffle.css";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";

export default function Shuffle({ text = "TEXT" }) {
  const ref = useRef();

  useEffect(() => {
    const chars = ref.current.querySelectorAll("span");

    chars.forEach((char, index) => {
      const finalChar = char.dataset.value;
      let iteration = 0;

      gsap.to({}, {
        duration: 1,
        delay: index * 0.05,
        onUpdate: () => {
          char.innerText =
            letters[Math.floor(Math.random() * letters.length)];
          iteration++;

          if (iteration > 10) {
            char.innerText = finalChar;
          }
        }
      });
    });
  }, [text]);

  return (
    <h1 ref={ref} className="shuffle-text">
      {text.split("").map((char, i) => (
        <span key={i} data-value={char}>{char}</span>
      ))}
    </h1>
  );
}
