import { mountGridDemo, mountMomentsDemo } from '@jobs-web/media-grid/demo';
import { asset } from '../../dom.js';

function fixture() {
  return [
    { id: 'photo', kind: 'image', src: asset('splash.jpg') },
    { id: 'clip', kind: 'video', src: asset('splash.mp4') },
    { id: 'loop', kind: 'animated', src: asset('splash.gif') },
    { id: 'mark', kind: 'image', src: asset('jobs.png') },
  ];
}

export const mediaGridLabs = {
  JobsMediaGridDemoVC: {
    status: 'supported',
    mount: (host, { t }) => mountGridDemo(host, { t, assets: fixture() }),
  },
  JobsMediaGridMomentsDemoVC: {
    status: 'supported',
    mount: (host, { t }) => mountMomentsDemo(host, { t, assets: fixture() }),
  },
};
