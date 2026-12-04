
import { useRef, useState, useCallback } from "react";

export default function useCamera() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [error, setError] = useState("");

  const startCamera = useCallback(async () => {
    try {
      setError("");

      // Hentikan stream sebelumnya
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }

      let stream;

      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: "user",
            width: { ideal: 1920 },
            height: { ideal: 1080 },
            frameRate: { ideal: 30 }
          }
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: "user"
          }
        });
      }

      streamRef.current = stream;

      const video = videoRef.current;

      if (video) {
        video.srcObject = stream;
        video.muted = true;
        video.playsInline = true;

        await video.play();

        setCameraActive(true);

        const settings = stream.getVideoTracks()[0].getSettings();

        console.log("Camera resolution:", settings.width, settings.height);
      }
    } catch (err) {
      console.error(err);
      setError("Kamera tidak dapat diakses.");
      setCameraActive(false);
    }
  }, []);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(track => track.stop());

    streamRef.current = null;
    setCameraActive(false);

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  return {
    videoRef,
    cameraActive,
    error,
    startCamera,
    stopCamera
  };
}
