import { containerLabs } from './Sections/micro-apps/container-labs.js';
import { extendedLabs } from './Sections/shared/extended-labs.js';
import { labs } from './Sections/shared/labs.js';
import { mountMessageList } from './Sections/feature-pages/message-list.js';
import { nativeBridgeLabs } from './Sections/micro-apps/native-bridge.js';
import { mediaGridLabs } from './Sections/basic-navigation/media-grid-demos.js';

export const allLabs = {
  ...containerLabs,
  ...extendedLabs,
  ...labs,
  ...nativeBridgeLabs,
  ...mediaGridLabs,
  MessageListDemoVC: { mount: mountMessageList, status: 'supported' },
};
