import React from 'react';
import { Music } from 'lucide-react';

const CurrentSongInfo = ({ song }) => (
  <div className="current-song">
    <div className="current-song-icon">
      <Music className="icon" />
    </div>
    <div>
      <h4 className="current-song-name">
        {song?.name || 'No song selected'}
      </h4>
      <p className="current-song-artist">Unknown Artist</p>
    </div>
  </div>
);

export default CurrentSongInfo;
