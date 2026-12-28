declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function trackTurtleEvent(
  event: 'code_copy' | 'code_run' | 'image_convert',
  details: { example?: string, quality?: string } = {}
) {
  if (!import.meta.client) return
  window.gtag?.('event', event, { page_path: window.location.pathname, ...details })
}
