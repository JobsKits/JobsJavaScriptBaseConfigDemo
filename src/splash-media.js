import { asset, el } from './dom.js';

const remoteImage = 'https://raw.githubusercontent.com/JobsKits/JobsJavaScriptBaseConfigDemo/main/public/assets/jobs.png';
const remoteVideo = 'https://raw.githubusercontent.com/JobsKits/JobsSwiftBaseConfigDemo/main/JobsSwiftBaseConfigDemo/%E5%85%B6%E4%BB%96/Resources/%E8%A7%86%E9%A2%91/welcome_video.mp4';

export function splashMedia(content) {
  if (content === 'localGif' || content === 'remoteImage') {
    return el('img', {
      class: 'splash-preview', alt: '', referrerpolicy: 'no-referrer', 'data-branded': '',
      onLoad: event => { event.currentTarget.dataset.ready = ''; },
      src: content === 'localGif' ? asset('splash.gif') : remoteImage,
    });
  }
  if (content !== 'localVideo' && content !== 'remoteVideo') return null;

  const local = asset('splash.mp4');
  const video = el('video', {
    class: 'splash-preview', 'aria-hidden': 'true', autoplay: true, playsinline: true,
    'data-branded': content === 'localVideo' ? '' : undefined,
    onPlaying: event => { event.currentTarget.dataset.ready = ''; },
    onError: event => {
      const player = event.currentTarget;
      delete player.dataset.ready;
      if (player.getAttribute('src') === remoteVideo) {
        player.dataset.branded = '';
        player.src = local;
      }
    },
  });
  video.muted = true;
  video.src = content === 'remoteVideo' ? remoteVideo : local;
  return video;
}
