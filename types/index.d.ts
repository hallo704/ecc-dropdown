export type EccState = 'on' | 'off' | 'missing' | 'unknown'

declare module 'claude-code' {
  interface PluginState {
    'ecc-dropdown': { state: EccState; isBusy: boolean }
  }
}
