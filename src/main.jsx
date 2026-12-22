import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import { trackEvent } from '@/lib/analytics'
import '@/index.css'

document.addEventListener(
  'click',
  (event) => {
    const target = event.target
    const element =
      target instanceof Element
        ? target
        : target && target.parentElement instanceof Element
          ? target.parentElement
          : null
    const anchor = element ? element.closest('a[href^="tel:"]') : null
    if (anchor) {
      trackEvent('phone_click', {
        link_url: anchor.getAttribute('href'),
        page_path: window.location.pathname,
      })
    }
  },
  true
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
