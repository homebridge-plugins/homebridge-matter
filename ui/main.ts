import { definePluginUi, devicesTab, settingsTab, supportTab } from '@bwp91/plugin-ui-kit'

import logo from '../branding/Homebridge_x_Matter.png'
import Banner from './Banner.vue'

export default definePluginUi({
  name: 'homebridge-matter',
  logo: { src: logo, width: '60%' },
  firstConfig: { name: 'Homebridge Matter' },
  banner: Banner,
  tabs: [
    settingsTab(),
    devicesTab({
      source: 'matter',
      fields: [
        {
          label: 'Plugin',
          value: device => device.plugin,
        },
        {
          label: 'Platform',
          value: device => device.platform,
        },
        {
          label: 'UUID',
          value: device => device.uuid,
        },
        {
          label: 'Device Type',
          value: device => device.deviceType?.name,
        },
        {
          label: 'Serial Number',
          value: device => device.serialNumber,
        },
        {
          label: 'Manufacturer',
          value: device => device.manufacturer,
        },
        {
          label: 'Model',
          value: device => device.model,
        },
        {
          label: 'Firmware Revision',
          value: device => device.context.firmwareRevision,
        },
        {
          label: 'Hardware Revision',
          value: device => device.context.hardwareRevision,
        },
        {
          label: 'Device ID',
          value: device => device.$deviceId,
        },
        {
          label: 'Protocol',
          value: device => device.$protocol,
        },
      ],
    }),
    supportTab(),
  ],
})
