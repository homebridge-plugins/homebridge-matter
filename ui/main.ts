import { definePluginUi, deviceFields, devicesTab, settingsTab, supportTab } from '@bwp91/plugin-ui-kit'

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
      fields: deviceFields({
        id: device => device.$deviceId,
        serialNumber: device => device.serialNumber,
        manufacturer: device => device.manufacturer,
        model: device => device.model,
        firmware: device => device.context.firmwareRevision,
        hardware: device => device.context.hardwareRevision,
        more: [
          {
            label: 'Device Type',
            value: device => device.deviceType?.name,
          },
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
            label: 'Protocol',
            value: device => device.$protocol,
          },
        ],
      }),
    }),
    supportTab(),
  ],
})
