import "./Controls.css";



const Controls = ({ isPlaying, togglePlay, volume, changeVolume }) => {
  
  return (
    <div className="controls">
      <button onClick={togglePlay}>
        {isPlaying ? "⏸" : "▶"}
      </button>

      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        onChange={changeVolume}
      />
    </div>
  );
};

export default Controls;
