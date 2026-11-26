import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { EccState } from '../types'

const state = atom({ plugin: 'ecc-dropdown', key: 'state' } as const, 'unknown' as EccState)
const isBusy = atom({ plugin: 'ecc-dropdown', key: 'isBusy' } as const, false)

type PluginEntry = { id?: string; enabled?: boolean }

async function refresh($: EngineInterface): Promise<void> {
  let next: EccState = 'unknown'
  try {
    const { exitCode, stdout } = await $.process.run(['claude', 'plugin', 'list', '--json'])
    if (exitCode === 0) {
      const list = JSON.parse(stdout) as PluginEntry[]
      const ecc = list.find(p => typeof p.id === 'string' && p.id.split('@')[0] === 'ecc')
      next = ecc === undefined ? 'missing' : ecc.enabled === true ? 'on' : 'off'
    }
  } catch {
    next = 'unknown'
  }
  await update($, state, () => next)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const started = await next(e)
    await refresh($)
    return started
  })

  on('turn.complete', async ($, e, next) => {
    const done = await next(e)
    if (await read($, isBusy)) {
      await update($, isBusy, () => false)
      await refresh($)
    }
    return done
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }
    const current = await read($, state)
    if (current === 'missing') {
      return next(e)
    }
    const busy = await read($, isBusy)
    const { Box, Select, Text } = $.ui.resolve(e)

    return (
      <Box>
        <Select
          key="ecc"
          label="ECC"
          value={current === 'on' ? 'on' : 'off'}
          options={[
            { value: 'on', label: 'An' },
            { value: 'off', label: 'Aus' },
          ]}
          onSelect={value => {
            if (value === current || busy) {
              return
            }
            void (async () => {
              await update($, isBusy, () => true)
              await $.prompt.submit({ text: value === 'on' ? '/ecc-switch:on' : '/ecc-switch:off' })
            })()
          }}
        />
        {busy ? <Text dimColor> wird umgeschaltet…</Text> : null}
        {current === 'unknown' ? <Text dimColor> (Status unbekannt)</Text> : null}
      </Box>
    )
  })
}
