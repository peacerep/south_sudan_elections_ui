const renderHost = 'peacerep-south-sudan-elections.onrender.com'
const measurementId = 'G-4B20RVYEPL'
const preferenceKey = 'south-sudan-analytics-consent'
const disableKey = `ga-disable-${measurementId}`

if (window.location.hostname === renderHost) {
  const settings = document.getElementById('analytics-settings')
  const preferences = document.getElementById('analytics-preferences')
  const accept = document.getElementById('analytics-accept')
  const decline = document.getElementById('analytics-decline')
  let tagLoaded = false

  function enableAnalytics() {
    window[disableKey] = false
    if (tagLoaded) return
    tagLoaded = true

    window.dataLayer = window.dataLayer || []
    window.gtag = function () { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none',
      cookie_flags: 'SameSite=Lax;Secure',
    })

    const tag = document.createElement('script')
    tag.async = true
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
    document.head.append(tag)
  }

  function disableAnalytics() {
    window[disableKey] = true
    // Remove only the two host-only GA cookies set by this tag.
    for (const name of ['_ga', `_ga_${measurementId.slice(2)}`]) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax; Secure`
    }
  }

  function showPreferences(open) {
    preferences.hidden = !open
    settings.setAttribute('aria-expanded', String(open))
  }

  function chooseAnalytics(choice) {
    try {
      window.localStorage.setItem(preferenceKey, choice)
    } catch {
      // The choice still applies to this page if storage is unavailable.
    }

    if (choice === 'granted') enableAnalytics()
    else disableAnalytics()
    showPreferences(false)
    settings.focus()
  }

  settings.addEventListener('click', () => {
    showPreferences(preferences.hidden)
    if (!preferences.hidden) accept.focus()
  })
  accept.addEventListener('click', () => chooseAnalytics('granted'))
  decline.addEventListener('click', () => chooseAnalytics('denied'))

  let choice
  try {
    choice = window.localStorage.getItem(preferenceKey)
  } catch {
    // No stored consent: leave the tag unloaded.
  }
  settings.hidden = false
  if (choice === 'granted') enableAnalytics()
  else if (choice !== 'denied') showPreferences(true)

  window.addEventListener('storage', (event) => {
    if ((event.key === preferenceKey || event.key === null) && event.newValue !== 'granted') {
      disableAnalytics()
    }
  })
}
