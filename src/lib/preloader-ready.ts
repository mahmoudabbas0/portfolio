/** Subscribe to the preloader finishing; the event may already have fired during hydration. */
export function whenPreloaderDone(
  isPreloading: () => boolean,
  subscribe: (ready: () => void) => () => void,
  ready: () => void,
) {
  let finished = false;
  let unsubscribe = () => {};
  const finish = () => {
    if (finished) return;
    finished = true;
    unsubscribe();
    ready();
  };
  unsubscribe = subscribe(finish);
  if (finished) unsubscribe();
  if (!isPreloading()) finish();
  return unsubscribe;
}
