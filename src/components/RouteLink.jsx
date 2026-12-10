import { useEffect, useState } from 'react'

function Link({ href, children, onClick, ...props }) {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const updatePath = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', updatePath)
    return () => window.removeEventListener('popstate', updatePath)
  }, [])

  function navigate(event) {
    onClick?.(event)
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return

    event.preventDefault()
    const destination = new URL(href, window.location.href)
    window.history.pushState({}, '', destination)
    setPathname(destination.pathname)
    window.dispatchEvent(new PopStateEvent('popstate'))
    if (destination.hash) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(decodeURIComponent(destination.hash.slice(1)))?.scrollIntoView()
        })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  return <a href={href} onClick={navigate} aria-current={pathname === href ? 'page' : undefined} {...props}>{children}</a>
}

export { Link }
