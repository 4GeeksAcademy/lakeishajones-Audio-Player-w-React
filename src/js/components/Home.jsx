import React, { useState, useEffect, useRef } from 'react';
import { Music, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import Header from '../components/Header';
import PlayerBar from '../components/PlayerBar';
import Loading from '../components/Loading';
import PlayerControls from '../components/PlayerControls';
import CurrentSongInfo from '../components/CurrentSongInfo';
import SongItem from '../components/SongItem';
import Timeline from '../components/Timeline';
import Playlist from '../components/Playlist';

// Custom Hook for Audio Logic
const useAudioPlayer = (songs) => {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef(null);

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentSongIndex]);

  // Update audio source when song changes
  useEffect(() => {
    if (songs.length > 0 && audioRef.current) {
      const currentSong = songs[currentSongIndex];
      const baseUrl = 'https://playground.4geeks.com';
      audioRef.current.src = baseUrl + currentSong.url;
      audioRef.current.volume = volume;
      audioRef.current.load();
    }
  }, [currentSongIndex, songs, volume]);

  // Handler functions
  const handlePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          // Playback started successfully
        }).catch(() => {
          // Auto-play was prevented
          setIsPlaying(false);
        });
      }
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    const nextIndex = (currentSongIndex + 1) % songs.length;
    setCurrentSongIndex(nextIndex);
    setIsPlaying(true);
  };

  const handlePrevious = () => {
    const prevIndex = currentSongIndex === 0 ? songs.length - 1 : currentSongIndex - 1;
    setCurrentSongIndex(prevIndex);
    setIsPlaying(true);
  };

  const handleSongSelect = (index) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  const handleVolumeUp = () => {
    const newVolume = Math.min(volume + 0.1, 1);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const handleVolumeDown = () => {
    const newVolume = Math.max(volume - 0.1, 0);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  return {
    audioRef,
    currentSongIndex,
    isPlaying,
    volume,
    currentTime,
    duration,
    handlePlayPause,
    handleNext,
    handlePrevious,
    handleSongSelect,
    handleVolumeUp,
    handleVolumeDown
  };
};

// Home Component
const Home = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const audioPlayer = useAudioPlayer(songs);
  
  // Fetch songs from API
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://playground.4geeks.com/sound/songs');
        const data = await response.json();
        if (data && data.songs) {
          setSongs(data.songs);
        } else {
          setSongs(data || []);
        }
      } catch (error) {
        console.error('Error fetching songs:', error);
        // Fallback data
        const fallbackSongs = [
          { id: 1, name: "Sample Song 1", url: "/sound/files/mario/songs/castle.wav" },
          { id: 2, name: "Sample Song 2", url: "/sound/files/mario/songs/hurry-starman.wav" }
        ];
        setSongs(fallbackSongs);
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  if (loading) {
    return <Loading />;
  }

  const currentSong = songs[audioPlayer.currentSongIndex];

  return (
    <div className="app">
      <audio ref={audioPlayer.audioRef} />
      
      <Header />
      
      <Playlist
        songs={songs}
        currentSongIndex={audioPlayer.currentSongIndex}
        isPlaying={audioPlayer.isPlaying}
        onSongSelect={audioPlayer.handleSongSelect}
      />
      
      <PlayerBar
        currentSong={currentSong}
        isPlaying={audioPlayer.isPlaying}
        volume={audioPlayer.volume}
        currentTime={audioPlayer.currentTime}
        duration={audioPlayer.duration}
        onPlayPause={audioPlayer.handlePlayPause}
        onNext={audioPlayer.handleNext}
        onPrevious={audioPlayer.handlePrevious}
        onVolumeUp={audioPlayer.handleVolumeUp}
        onVolumeDown={audioPlayer.handleVolumeDown}
      />
    </div>
  );
};

export default Home;