
import { Camera, RotateCcw } from "lucide-react";

export default function CameraPreview({
  videoRef,
  cameraActive,
  countdown,
  onStart,
  onCapture,
  onReset,
  error,
  capturing,
}) {
  return (
    <div className="camera-container">
      <div className="camera-screen">
        
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        preload="metadata"
        className="camera-video"
        style={{
          display: cameraActive ? "block" : "none",
        }}
      />


        {!cameraActive && (
          <div className="camera-placeholder">
            <Camera size={55} />
            <h3>Ready for your moment?</h3>
            <p>Aktifkan kamera untuk mulai berfoto</p>
          </div>
        )}

        {countdown > 0 && (
          <div className="countdown">{countdown}</div>
        )}
      </div>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <div className="camera-actions">
        {!cameraActive ? (
          <button className="primary-button" onClick={onStart}>
            <Camera size={18} />
            Start Camera
          </button>
        ) : (
          <>
            <button
              className="primary-button"
              onClick={onCapture}
              disabled={capturing}
            >
              <Camera size={18} />
              {capturing ? "Taking Photos..." : "Take Photos"}
            </button>

            <button
              className="secondary-button"
              onClick={onReset}
              disabled={capturing}
            >
              <RotateCcw size={18} />
              Reset
            </button>
          </>
        )}
      </div>
    </div>
  );
}
