import { useRef, useEffect, useState } from "react";
import WaveSurfer from "wavesurfer.js";
import { usePlayerStore } from "./playerStore";

export default function MusicPlayer() {

  const { track, playing, pause, resume } = usePlayerStore();

  const waveformRef = useRef(null);
  const waveSurfer = useRef(null);

  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {

    if (!track) return;

    if (waveSurfer.current) {
      waveSurfer.current.destroy();
    }

    waveSurfer.current = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: "#4ade80",
      progressColor: "#22c55e",
      height: 60,
      responsive: true,
      barWidth: 2,
      barRadius: 2
    });

    waveSurfer.current.load(track.fileUrl);

    waveSurfer.current.on("ready", () => {
      setDuration(waveSurfer.current.getDuration());
    });

    waveSurfer.current.on("audioprocess", () => {
      setProgress(waveSurfer.current.getCurrentTime());

      if (track.preview && waveSurfer.current.getCurrentTime() >= 30) {
        waveSurfer.current.pause();
      }
    });

  }, [track]);

  useEffect(() => {

    if (!waveSurfer.current) return;

    if (playing) {
      waveSurfer.current.play();
    } else {
      waveSurfer.current.pause();
    }

  }, [playing]);

  const togglePlay = () => {
    if (playing) pause();
    else resume();
  };

  const formatTime = (time) => {

    if (!time) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  if (!track) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        background: "#0b1220",
        padding: "15px 20px",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        display: "flex",
        flexDirection: "column",
        gap: "10px"
      }}
    >

      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>

        <img
          src={track.coverUrl}
          alt=""
          style={{
            width: 50,
            height: 50,
            borderRadius: 6
          }}
        />

        <div style={{ width: 200 }}>
          <p style={{ margin: 0 }}>{track.title}</p>
          <small>{track.artist?.name}</small>
        </div>

        <button
          onClick={togglePlay}
          style={{
            padding: "8px 16px",
            borderRadius: 6,
            border: "none",
            cursor: "pointer"
          }}
        >
          {playing ? "Pause" : "Play"}
        </button>

        <span>{formatTime(progress)}</span>

        <span>{formatTime(duration)}</span>

      </div>

      {/* Waveform */}

      <div ref={waveformRef} />

    </div>
  );
}