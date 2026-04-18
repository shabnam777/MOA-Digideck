import React, { useRef, useState,  } from 'react';
import { FaPlay, FaPause } from "react-icons/fa";

import vid6 from '../assets/videos/vid6.mp4';


const VIDEOS = [ vid6];


export default function SlideVideos({ onNext }) {

const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  const handleVideoEnd = () => {
    if (currentIndex < VIDEOS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setIsPlaying(true);
    } else {
      if (onNext) onNext();
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <div className="video-container">
      <video
        key={currentIndex}
        ref={videoRef}
        src={VIDEOS[currentIndex]}
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        className="video"
      />

      {/* Play / Pause Button */}
      <button className="control-btn" onClick={togglePlay}>
        {isPlaying ? <FaPause /> : <FaPlay />}
      </button>
    </div>
  );
}