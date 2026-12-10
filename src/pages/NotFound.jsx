import Button from '../components/Button.jsx'

function NotFound() {
  return (
    <main className="not-found container">
      <span className="eyebrow">404 · A little off course</span>
      <h1>This page took<br /><span className="accent-text">the scenic route.</span></h1>
      <p>Let’s get you back to something good.</p>
      <Button href="/">Back to the homepage <span aria-hidden="true">↗</span></Button>
    </main>
  )
}

export default NotFound
