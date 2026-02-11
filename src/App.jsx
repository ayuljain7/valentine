import { useState, useRef, useEffect } from "react";
import confetti from "canvas-confetti";
import "./App.css";

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const noBtnRef = useRef(null);
  const audioRef = useRef(null);

  const moveNoButton = () => {
    const button = noBtnRef.current;
    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 60;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    button.style.position = "fixed";
    button.style.left = randomX + "px";
    button.style.top = randomY + "px";
    button.style.transform = "scale(0.7)";

    setTimeout(() => {
      button.style.transform = "scale(1)";
    }, 300);
  };

  const handleYes = () => {
    setAccepted(true);
    audioRef.current.play();

    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="app">
      <audio
        ref={audioRef}
        src="https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav"
      />

      {!accepted ? (
        <div className="card">
          <h1>Will you be my Valentine, Diksha? 💖</h1>

          <div className="buttons">
            <button className="yesBtn" onClick={handleYes}>
              Yes ❤️
            </button>

            <button
              ref={noBtnRef}
              className="noBtn"
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
            >
              No 😢
            </button>
          </div>
        </div>
      ) : (
        <div className="success">
          <h1>YAYYYY Diksha!!! ❤️🥰</h1>
          <p>You just made my whole year magical ✨</p>
        </div>
      )}
    </div>
  );
}

