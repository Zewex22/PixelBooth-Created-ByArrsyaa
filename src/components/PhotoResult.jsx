
import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { drawFrame } from "../utils/drawFrame";

export default function PhotoResult({
  photos,
  frame,
  character,
}) {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [renderError, setRenderError] = useState("");

  useEffect(() => {
    if (!photos.length) {
      setReady(false);
      return;
    }

    let cancelled = false;
    setReady(false);
    setRenderError("");

    async function renderPhotoStrip() {
      try {
        const images = await Promise.all(
          photos.map((src) => {
            return new Promise((resolve, reject) => {
              const img = new Image();

              img.onload = () => resolve(img);
              img.onerror = () =>
                reject(new Error("Gagal memuat foto."));

              img.src = src;
            });
          })
        );

        if (cancelled) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        const width = 600;
        const photoWidth = 480;
        const photoHeight = 300;
        const gap = 25;
        const topSpace = 150;
        const bottomSpace = 140;

        const height =
          topSpace +
          images.length * photoHeight +
          (images.length - 1) * gap +
          bottomSpace;

        canvas.width = width;
        canvas.height = height;

        // Gambar background dan dekorasi frame
        drawFrame(ctx, frame, character, width, height);

        // Judul
        ctx.fillStyle = frame.text;
        ctx.textAlign = "center";
        ctx.font = "bold 38px Arial";
        ctx.fillText("PIXELBOOTH", width / 2, 65);

        ctx.font = "18px Arial";
        ctx.fillText(
          "♡ YOUR HAPPY MOMENTS ♡",
          width / 2,
          105
        );

        // Foto
        images.forEach((img, index) => {
          const x = (width - photoWidth) / 2;
          const y =
            topSpace + index * (photoHeight + gap);

          // Shadow foto
          ctx.save();
          ctx.shadowColor = "#00000025";
          ctx.shadowBlur = 12;
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(x - 5, y - 5, photoWidth + 10, photoHeight + 10);
          ctx.restore();

          // Crop foto agar proporsional
          const scale = Math.max(
            photoWidth / img.width,
            photoHeight / img.height
          );

          const sw = photoWidth / scale;
          const sh = photoHeight / scale;
          const sx = (img.width - sw) / 2;
          const sy = (img.height - sh) / 2;

          ctx.save();
          ctx.beginPath();
          ctx.rect(x, y, photoWidth, photoHeight);
          ctx.clip();

          ctx.drawImage(
            img,
            sx,
            sy,
            sw,
            sh,
            x,
            y,
            photoWidth,
            photoHeight
          );

          ctx.restore();

          // Border foto
          ctx.strokeStyle = frame.primary;
          ctx.lineWidth = 4;
          ctx.strokeRect(
            x,
            y,
            photoWidth,
            photoHeight
          );
        });

        // Footer
        ctx.fillStyle = frame.text;
        ctx.font = "bold 21px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
          `${character.name} • Made with love`,
          width / 2,
          height - 45
        );

        if (!cancelled) setReady(true);
      } catch (error) {
        if (!cancelled) {
          setRenderError(error.message);
        }
      }
    }

    renderPhotoStrip();

    return () => {
      cancelled = true;
    };
  }, [photos, frame, character]);

  const downloadPhoto = () => {
    const canvas = canvasRef.current;
    if (!canvas || !ready) return;

    canvas.toBlob((blob) => {
      if (!blob) {
        setRenderError("Gagal membuat file PNG.");
        return;
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.download = "pixelbooth-memory.png";
      link.href = url;
      link.click();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  };

  if (!photos.length) return null;

  return (
    <div className="result-container">
      <h2>Your Photo Memories ✨</h2>

      {renderError && (
        <p className="error-message">{renderError}</p>
      )}

      <canvas
        ref={canvasRef}
        className="result-canvas"
      />

      <button
        className="primary-button"
        onClick={downloadPhoto}
        disabled={!ready}
      >
        <Download size={18} />
        {ready ? "Download Photo PNG" : "Preparing Photo..."}
      </button>
    </div>
  );
}
