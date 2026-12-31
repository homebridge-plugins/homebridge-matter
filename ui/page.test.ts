import { openPage } from '@bwp91/plugin-ui-kit/testing'
import { afterEach, describe, expect, it } from 'vitest'

import ui from './main.js'
import sample from './sample.js'

afterEach(() => {
  document.body.innerHTML = ''
})

function open(data = {}) {
  return openPage(ui, {
    ...sample,
    ...data,
  }, 'Matter')
}

describe('the settings page', () => {
  it('keeps all settings as they were when a user looks around and saves', async () => {
    const { click, host } = await open()
    for (const { label } of [...ui.tabs, ui.tabs[0]]) {
      await click(label)
    }
    expect(host.save()).toEqual([
      { platform: 'Matter', ...sample.config },
    ])
  })

  it('gives a new user the first settings', async () => {
    const { click, host } = await open({ config: undefined })
    await click('Continue →')
    expect(host.save()).toEqual([
      {
        platform: 'Matter',
        ...{ name: 'Homebridge Matter' },
      },
    ])
  })

  it('shows the details of a device', async () => {
    const { click, text } = await open()
    await click('My Devices')
    expect(text()).toContain('Pluginhomebridge-matter')
    expect(text()).toContain('PlatformMatter')
    expect(text()).toContain('UUIDu-1')
    expect(text()).toContain('Device TypeOnOffLight')
    expect(text()).toContain('Serial NumberM-1')
    expect(text()).toContain('ManufacturerHomebridge')
    expect(text()).toContain('ModelHB-1')
    expect(text()).toContain('Firmware Revision1.0')
    expect(text()).toContain('Hardware Revision2.0')
    expect(text()).toContain('Device ID0E:AA')
    expect(text()).toContain('Protocolmatter')
  })
})

it('says on every tab that this is experimental', async () => {
  const { click, text } = await open()
  for (const { label } of ui.tabs) {
    await click(label)
    expect(text()).toContain('should be considered experimental')
  }
})
