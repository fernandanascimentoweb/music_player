import React from 'react'
import './songlist.css'


const SongList = ({ songs, currentSong, onSelectSong }) => {
  return (
    <div className='songs'>
        <p className='title'>Next Songs</p>
       
      {songs.map((song) => (
        <div
          key={song.id}
          className={`song ${
            currentSong.id === song.id ? "active" : ""
          }`}
          onClick={() => onSelectSong(song)}
        >
          <img src={song.image} alt="thumb" />
          <div>
            <h4>{song.title}</h4>
            <span>{song.artist}</span>
          </div>
          <span>{song.time}</span>
        </div>
      ))}


    </div>
  )
}

export default SongList