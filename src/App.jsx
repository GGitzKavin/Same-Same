import React, { useState, useMemo } from "react";

const VOWELS = ["a", "e", "i", "o", "u"];

function rotateVowels(text, offset) {
  return Array.from(text)
    .map((ch) => {
      const lower = ch.toLowerCase();
      const idx = VOWELS.indexOf(lower);
      if (idx === -1) return ch;
      const newVowel = VOWELS[(idx + offset) % 5];
      return ch === lower ? newVowel : newVowel.toUpperCase();
    })
    .join("");
}

const RANDOM_PHRASES = [
  "America",
  "Gelatinous vernacular",
  "Invent something new",
  "Hello world",
  "Scramble this text",
  "Design and code",
  "Programming magic",
  "Electric dreams",
  "Symphonic chaos",
  "Artificial wonder",
];

export default function App() {
  const [input, setInput] = useState("Gelatinous vernacular");
  const [font, setFont] = useState("Inter");
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [fontSize, setFontSize] = useState(64);

  const outputs = useMemo(() => [0, 1, 2, 3, 4].map((i) => rotateVowels(input, i)), [input]);

  function randomize() {
    const pick = RANDOM_PHRASES[Math.floor(Math.random() * RANDOM_PHRASES.length)];
    setInput(pick);
  }

  const fontMap = {
    Inter: "Inter, sans-serif",
    Poppins: "Poppins, sans-serif",
    "Space Grotesk": "Space Grotesk, sans-serif",
    Serif: "Georgia, serif",
  };

  return (
    <div className="min-h-screen bg-bg text-fg px-16 py-12 relative">
      
      {/* nav top right */}
      <div className="absolute top-12 right-16 flex gap-8 opacity-70 text-base">
        <div className="cursor-pointer hover:opacity-100">Ideas</div>
        <div className="cursor-pointer hover:opacity-100">About</div>
        <div className="cursor-pointer hover:opacity-100">Share</div>
      </div>

      {/* main title */}
      <h1 className="text-accent text-8xl font-extrabold leading-none mt-10">
        Same<br/>Same.
      </h1>

      {/* input box */}
      <div className="relative mt-20">
        <input
          className="w-full border border-muted rounded-2xl py-6 pl-8 pr-[180px] text-3xl bg-transparent placeholder-fg/30"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type something"
        />

        {/* X clear inside */}
        {input.length > 0 && (
          <button
            onClick={() => setInput("")}
            className="absolute right-36 top-1/2 -translate-y-1/2 text-fg/60 hover:text-fg text-2xl"
          >
            ✕
          </button>
        )}

        {/* Random button inside */}
        <button
          onClick={randomize}
          className="absolute right-5 top-1/2 -translate-y-1/2 bg-accent text-black font-bold px-6 py-3 rounded-xl"
        >
          Random
        </button>
      </div>

      {/* controls row */}
      <div className="flex items-center gap-4 mt-6 opacity-70">
        <button
          onClick={() => setIsBold(!isBold)}
          className={`px-3 py-1 border border-muted rounded ${isBold ? "bg-accent text-black" : ""}`}
        >
          B
        </button>
        <button
          onClick={() => setIsItalic(!isItalic)}
          className={`px-3 py-1 border border-muted rounded ${isItalic ? "bg-accent text-black" : ""}`}
        >
          I
        </button>

        <select
          value={font}
          onChange={(e) => setFont(e.target.value)}
          className="border border-muted bg-transparent px-3 py-1 rounded text-fg"
        >
          <option>Inter</option>
          <option>Poppins</option>
          <option>Space Grotesk</option>
          <option>Serif</option>
        </select>

        <input
          type="range"
          min={16}
          max={140}
          value={fontSize}
          onChange={(e) => setFontSize(parseInt(e.target.value))}
        />
        <span>{fontSize}px</span>
      </div>

      {/* generated words */}
      <div className="mt-20 space-y-8">
        {outputs.map((text, i) => (
          <p
            key={i}
            style={{
              fontFamily: fontMap[font],
              fontWeight: isBold ? 800 : 400,
              fontStyle: isItalic ? "italic" : "normal",
              fontSize: `${fontSize}px`,
            }}
            className="opacity-90"
          >
            {text}
          </p>
        ))}
      </div>

    </div>
  );
}
