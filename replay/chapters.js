const chapters = document.querySelector('.replay-chapters details');
const video = document.querySelector('#replay-video');
let pendingSeek = null;

if (matchMedia('(min-width: 720px)').matches) {
  chapters.open = true;
}

video.addEventListener('loadedmetadata', () => {
  if (pendingSeek !== null && Math.abs(video.currentTime - pendingSeek) > 0.25) {
    video.currentTime = pendingSeek;
  }
  pendingSeek = null;
});

chapters.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = event.target instanceof Element ? event.target.closest('a') : null;
  const fragment = link && /^#t=(\d+)$/.exec(link.hash);
  if (!fragment) return;

  event.preventDefault();
  const seconds = Number(fragment[1]);

  // Preserve the latest click while the MP4 starts loading.
  pendingSeek = video.readyState === HTMLMediaElement.HAVE_NOTHING ? seconds : null;
  video.currentTime = seconds;

  // Call play in the click handler so the browser can use the user activation.
  video.play()?.catch(() => {});
  video.focus({ preventScroll: true });
  video.scrollIntoView({ behavior: 'instant', block: 'start' });
});
