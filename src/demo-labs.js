import { containerLabs } from './container-labs.js';
import { extendedLabs } from './extended-labs.js';
import { labs } from './labs.js';
import { mountMessageList } from './message-list.js';
import { nativeBridgeLabs } from './native-bridge.js';

export const allLabs = {
  ...containerLabs,
  ...extendedLabs,
  ...labs,
  ...nativeBridgeLabs,
  MessageListDemoVC: { mount: mountMessageList, status: 'supported' },
};
