import React from 'react'
import './nowplaying.css'


const NowPlaying = ({ song }) => {
  return (
    <div className='now-playing'>
      <p className='label'>Currently Playing</p>
      <img src={song.image} alt="album" />
      <h3>{song.title}</h3>
      <span>{song.artist}</span>
    </div>
  );
};

export default NowPlaying