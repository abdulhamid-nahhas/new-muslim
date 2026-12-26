// One player for the whole site, so that two recordings never sound together.
let player;
export const stopSound = () => player?.pause();
// done runs once, when this recording ends, is paused, is replaced or cannot be played.
export function play(file, { rate = 1, loop = false, done = () => {} } = {}) {
  stopSound();
  const me = (player = new Audio(file));
  let over = false;
  const end = () => {
    if (over) return;
    over = true;
    done();
  };
  me.defaultPlaybackRate = me.playbackRate = rate;
  me.loop = loop;
  me.onended = me.onpause = end;
  me.play().catch(end);
  return me;
}
