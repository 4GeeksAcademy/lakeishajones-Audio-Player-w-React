import React from 'react';
import { Music } from 'lucide-react';

const Header = () => (
  <div className="header">
    <h1 className="title">
      <Music className="title-icon" />
      AudioPlayer
    </h1>
  </div>
);

export default Header;