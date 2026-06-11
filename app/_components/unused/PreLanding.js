export default function PreLanding( { flameRef, voiceRef, voiceWaveformEnabled = true } ) {
  return (<div>
    <canvas id="flame-canvas" ref={flameRef} />
      <canvas id="voice-canvas" ref={voiceRef} />
      <div className="scanlines" />
      <div className="grain" />
      <div className="flicker" />
      </div>
  );
}