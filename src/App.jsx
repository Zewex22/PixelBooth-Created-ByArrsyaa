
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Heart,
  Camera,
  Image as ImageIcon,
} from "lucide-react";

import ThemeSelector from "./components/ThemeSelector";
import CharacterSelector from "./components/CharacterSelector";
import CameraPreview from "./components/CameraPreview";
import PhotoResult from "./components/PhotoResult";
import useCamera from "./hooks/useCamera";

import "./index.css";

import FrameSelector, {
  frames,
} from "./components/FrameSelector";

const defaultTheme = {
  id: "pink",
  name: "Pink Dream",
  primary: "#EC80B5",
  background: "#FFF0F6",
  surface: "#FFFFFF",
  text: "#713B59",
};

const defaultCharacter = {
  id: "bunny",
  name: "Pink Bunny",
  emoji: "🐰",
  type: "Chibi",
};

export default function App() {
  const [theme, setTheme] = useState(defaultTheme);
  const [character, setCharacter] = useState(defaultCharacter);
  const [photos, setPhotos] = useState([]);
  const [countdown, setCountdown] = useState(0);
  const [capturing, setCapturing] = useState(false);

  const {
    videoRef,
    cameraActive,
    error,
    startCamera,
    stopCamera,
  } = useCamera();

  const [selectedFrame, setSelectedFrame] = useState(
  frames[0]
  );

  const wait = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  
const takePhotos = async () => {
  if (!videoRef.current || capturing) return;

  setCapturing(true);
  setPhotos([]);

  const capturedPhotos = [];

  try {
    for (let i = 0; i < 3; i++) {
      for (let number = 3; number >= 1; number--) {
        setCountdown(number);
        await wait(1000);
      }

      setCountdown(0);

      const video = videoRef.current;

      if (!video || video.readyState < 2) {
        throw new Error("Kamera belum siap.");
      }

      const canvas = document.createElement("canvas");

      // Menggunakan resolusi asli kamera
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d", {
        alpha: false
      });

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // Efek warna cerah dan natural
      ctx.filter = "brightness(1.08) contrast(1.05) saturate(1.08)";

      // Efek mirror untuk selfie
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);

      ctx.drawImage(
        video,
        0,
        0,
        canvas.width,
        canvas.height
      );

      ctx.filter = "none";

      // Simpan dengan kualitas JPEG tinggi
      const photo = canvas.toDataURL("image/jpeg", 0.95);

      capturedPhotos.push(photo);
      setPhotos([...capturedPhotos]);

      await wait(500);
    }
  } catch (err) {
    alert(err.message || "Gagal mengambil foto.");
  } finally {
    setCountdown(0);
    setCapturing(false);
  }
};


  const resetPhotos = () => {
    setPhotos([]);
  };

  return (
    <div
      className="app"
      style={{
        "--primary": theme.primary,
        "--background": theme.background,
        "--surface": theme.surface,
        "--text": theme.text,
      }}
    >
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">📸</span>
          PIXELBOOTH
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#themes">Themes</a>
          <a href="#characters">Characters</a>
          <a href="#frames">Frames</a>
          <a href="#studio">Studio</a>
        </div>

        <div className="nav-decoration">
          <Heart size={18} fill="var(--primary)" />
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">
              <Sparkles size={15} />
              YOUR DIGITAL PHOTOBOOTH
            </span>

            <h1>
              Capture Your
              <br />
              <span>Little Moments.</span>
            </h1>

            <p>
              Create beautiful memories with your favorite
              colors, adorable characters, and your own style.
            </p>

            <a href="#studio" className="primary-button hero-button">
              <Camera size={19} />
              Start Photobooth
            </a>

            <div className="hero-note">
              Made with love {character.emoji} ✨
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="hero-circle">
              <span>{character.emoji}</span>
              <div className="floating-star star-one">✦</div>
              <div className="floating-star star-two">♡</div>
              <div className="floating-star star-three">✧</div>
            </div>
            <div className="hero-caption">
              YOUR HAPPY PLACE ♡
            </div>
          </motion.div>
        </section>

        <section className="custom-section" id="themes">
          <div className="section-heading">
            <span className="eyebrow">MAKE IT YOURS</span>
            <h2>Choose Your Theme</h2>
            <p>Pick your favorite color mood!</p>
          </div>

          <ThemeSelector
            selected={theme}
            onSelect={setTheme}
          />
        </section>

        <section className="custom-section" id="characters">
          <div className="section-heading">
            <span className="eyebrow">MEET YOUR FRIENDS</span>
            <h2>Choose Your Character</h2>
            <p>Who will join your photo memories?</p>
          </div>

          <CharacterSelector
            selected={character}
            onSelect={setCharacter}
          />
        </section>

        <section className="studio-section" id="studio">
          <div className="section-heading">
            <span className="eyebrow">LET'S TAKE A PHOTO</span>
            <h2>Photobooth Studio</h2>
            <p>Get ready, smile, and capture your moment!</p>
          </div>

          <div className="studio-layout">
            <div className="studio-info">
              <div className="info-card">
                <span className="info-icon">🎨</span>
                <div>
                  <small>Selected Theme</small>
                  <strong>{theme.name}</strong>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">
                  {character.emoji}
                </span>
                <div>
                  <small>Your Character</small>
                  <strong>{character.name}</strong>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">📷</span>
                <div>
                  <small>Photo Session</small>
                  <strong>3 Pictures</strong>
                </div>
              </div>

              <div className="character-preview">
                <span>{character.emoji}</span>
                <p>Say cheese! ♡</p>
              </div>
            </div>

            <CameraPreview
              videoRef={videoRef}
              cameraActive={cameraActive}
              countdown={countdown}
              onStart={startCamera}
              onCapture={takePhotos}
              onReset={resetPhotos}
              error={error}
              capturing={capturing}
            />
          </div>
        </section>

        <section className="result-section">
          <PhotoResult
            photos={photos}
            frame={selectedFrame}
            character={character}
          />
        </section>


      <section className="custom-section" id="frames">
        <div className="section-heading">
          <span className="eyebrow">MAKE IT ADORABLE</span>

          <h2>Choose Your Photo Frame</h2>

          <p>
            Pick your favorite frame with cute illustrations!
          </p>
        </div>

        <FrameSelector
          selected={selectedFrame}
          onSelect={setSelectedFrame}
        />

        <div className="selected-frame-info">
          <span>✨</span>
          <p>
            Selected frame:
            <strong> {selectedFrame.name}</strong>
          </p>
        </div>
      </section>

      </main>

      <footer>
        <div className="logo">
          📸 PIXELBOOTH
        </div>
        <p>Made with love and little memories ♡</p>
        <span>© 2026 PIXELBOOTH</span>
      </footer>
    </div>
  );
}
