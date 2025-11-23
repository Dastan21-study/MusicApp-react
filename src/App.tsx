import React, { useRef, useState } from "react";
import "./App.css";

interface Song {
  title: string;
  src: string;
}

const songs: Song[] = [
  { title: "Виктор Цой — Группа крови", src: "/music/Виктор Цой - Группа крови.mp3" },
  { title: "Виктор Цой - Звезда по имени Солнце", src: "/music/Виктор Цой - Звезда по имени Солнце.mp3" },
  { title: "Виктор Цой - Кукушка", src: "/music/Виктор Цой - Кукушка.mp3" },
  { title: "Виктор Цой - Спокойная ночь", src: "/music/Виктор Цой - Спокойная ночь.mp3" },
  { title: "Виктор Цой - Закрой за мной дверь", src: "/music/Виктор Цой - Закрой за мной дверь, я ухожу.mp3" },
  { title: "Виктор Цой - Хочу перемен", src: "/music/Виктор Цой - Хочу перемен.mp3" },
  { title: "Виктор Цой - Кончится лето", src: "/music/Виктор Цой - Кончится лето.mp3" },
];

function Player() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState<number>(0);
  const [currentSong, setCurrentSong] = useState<Song>(songs[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (audio && audio.duration) {
      const current = audio.currentTime;
      const duration = audio.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (audio && audio.duration) {
      const newTime = (Number(event.target.value) / 100) * audio.duration;
      audio.currentTime = newTime;
      setProgress(Number(event.target.value));
    }
  };

  const playMusic = () => {
    audioRef.current?.play();
    setIsPlaying(true);
  };

  const pauseMusic = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const changeSong = (song: Song) => {
    setCurrentSong(song);
    setProgress(0);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
    }
  };

  return (
    <div className="player-container">
      <h1><img src="https://i.pinimg.com/236x/0a/87/af/0a87afbc24987b0d9dbb3762dad6dba7.jpg" width="150px"/> Музыкальный плеер</h1>

      <audio
        ref={audioRef}
        src={currentSong.src}
        onTimeUpdate={handleTimeUpdate}
      />

      <h2 className="song-title">{currentSong.title}</h2>
    
      <div className="controls">
        
        <button id="play" onClick={playMusic}>▶️</button>
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          className="progress-bar"
        />
        <button id="pause" onClick={pauseMusic}>⏸️</button>
      </div>

      <div className="song-list">
        {songs.map((song) => (
          <button
            key={song.src}
            className={`song-button ${song.title === currentSong.title ? "active" : ""}`}
            onClick={() => changeSong(song)}
          >
            {song.title}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Player;