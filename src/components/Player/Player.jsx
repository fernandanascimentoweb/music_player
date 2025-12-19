import React, { useRef, useState } from 'react'
import { songs } from '../../data/songs'
import NowPlaying from '../NowPlaying/NowPlaying'
import SongList from '../SongList/SongList'
import Controls from '../Controls/Controls'
import './player.css'


const Player = () => {

  const audioRef = useRef(null);

  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const playSong = (song) => {
    setCurrentSong(song);
    setTimeout(() => {
      audioRef.current.play();
      setIsPlaying(true);
    }, 0);
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const changeVolume = (e) => {
    const value = e.target.value;
    audioRef.current.volume = value;
    setVolume(value);
  };


  return (
    <div className='player'>
      <NowPlaying song={currentSong} />

      <audio ref={audioRef} src={currentSong.src} />

      <SongList
        songs={songs}
        currentSong={currentSong}
        onSelectSong={playSong} 
      />

      <Controls
        isPlaying={isPlaying}
        togglePlay={togglePlay}
        volume = {volume}
        changeVolume={changeVolume} />
    </div>
  )
}

export default Player