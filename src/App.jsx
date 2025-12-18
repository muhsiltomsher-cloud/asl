import './App.css'

const FIGMA_EMBED_URL =
  'https://embed.figma.com/proto/PY6rdIm4ZeJ1dfzIoedswU/EEP-WORKS?page-id=136%3A1015&node-id=136-1016&viewport=563%2C45%2C0.17&scaling=min-zoom&content-scaling=fixed&embed-host=share'
const FIGMA_FILE_URL =
  'https://www.figma.com/proto/PY6rdIm4ZeJ1dfzIoedswU/EEP-WORKS?page-id=136%3A1015&node-id=136-1016&viewport=563%2C45%2C0.17&scaling=min-zoom&content-scaling=fixed'

function App() {
  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">Aromatic Scents Lab · UAE spotlight</p>
        <h1>Embracing moments worth celebrating</h1>
        <p className="lede">
          Preview the refreshed Aromatic Scents Lab homepage experience from Figma. Scroll to the live
          embed or open the prototype in a dedicated tab.
        </p>
        <div className="actions">
          <a className="button primary" href={FIGMA_FILE_URL} target="_blank" rel="noreferrer">
            Open in Figma
          </a>
        </div>
      </header>

      <section className="frame-shell" id="embed">
        <div className="frame-header">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
          <span className="label">Aromatic Scents Lab prototype</span>
        </div>
        <div className="frame-body">
          <iframe title="Figma prototype" src={FIGMA_EMBED_URL} allowFullScreen loading="lazy" />
        </div>
      </section>
    </div>
  )
}

export default App
