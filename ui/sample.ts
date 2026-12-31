import type { Sample } from '@bwp91/plugin-ui-kit/testing'

/** Made-up data for the tests and for `npm run ui:preview`. */
export default {
  config: { name: 'Homebridge Matter', enableOnOffLight: true },
  matterAccessories: [
    {
      uuid: 'u-1',
      displayName: 'Lamp',
      plugin: 'homebridge-matter',
      platform: 'Matter',
      deviceType: { name: 'OnOffLight' },
      serialNumber: 'M-1',
      manufacturer: 'Homebridge',
      model: 'HB-1',
      context: { firmwareRevision: '1.0', hardwareRevision: '2.0' },
      $deviceId: '0E:AA',
      $protocol: 'matter',
    },
  ],
} satisfies Sample
