import React from 'react';
import { Music } from 'lucide-react';

// Song Item Component
const SongItem = ({ song, index, isActive, isPlaying, onSelect }) => (
  <div
    onClick={() => onSelect(index)}
    className={`song-item ${isActive ? 'song-item-active' : ''}`}
  >
    <div className="song-content">
      <div className="song-info">
        <div className={`song-icon ${isActive && isPlaying ? 'song-icon-playing' : ''}`}>
          <Music className="icon" />
        </div>
        <div>
          <h3 className="song-name">{song.name}</h3>
          <p className="song-artist">Unknown Artist</p>
        </div>
      </div>
      {isActive && isPlaying && (
        <div className="playing-indicator">
          <div className="bar bar-1"></div>
          <div className="bar bar-2"></div>
          <div className="bar bar-3"></div>
        </div>
      )}
    </div>
  </div>
);

const Playlist = ({ songs, currentSongIndex, isPlaying, onSongSelect }) => (
  <div className="playlist">
    <h2 className="playlist-title">Playlist</h2>
    <div className="song-list">
      {songs.map((song, index) => (
        <SongItem
          key={song.id || index}
          song={song}
          index={index}
          isActive={currentSongIndex === index}
          isPlaying={isPlaying}
          onSelect={onSongSelect}
        />
      ))}
    </div>
  </div>
);

export default Playlist;