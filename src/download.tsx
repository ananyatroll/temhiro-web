/** The newest app. A new version only replaces public/temhiro.apk, so this link never changes. */
const APK = '/temhiro.apk'

// Instagram, Facebook, TikTok and Telegram open links in a small browser of their own, which often cannot save files.
// There the same tap downloads the file in Chrome.
const isInsideApp = /Android/.test(navigator.userAgent) && /Instagram|FBAN|FBAV|musical_ly|TikTok|Telegram|; wv\)/.test(navigator.userAgent)
const inChrome = `intent://${location.host}${APK}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(location.origin + APK)};end`

export function GetApp({ children = 'Get the app' }: { children?: string }) {
  return <a className="button" href={isInsideApp ? inChrome : APK} download={isInsideApp ? undefined : 'temhiro.apk'}>{children}</a>
}
