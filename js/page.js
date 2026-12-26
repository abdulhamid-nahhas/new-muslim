// What every page shares: moving between pages, and cleaning up when one is left.
let jobs = [];
// f runs when the page now shown is left or drawn again.
export const onLeave = f => jobs.push(f);
export const leave = () => {
  const old = jobs;
  jobs = [];
  old.forEach(f => f());
};
let draw = () => {};
export const setRouter = f => (draw = f);
export const refresh = () => draw();
export const go = h => {
  if (location.hash === h) refresh();
  else location.hash = h;
};
// Draws again without moving the person from where they were reading.
export const keepPlace = async (f = refresh) => {
  const y = scrollY;
  await f();
  scrollTo(0, y);
};
