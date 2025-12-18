import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const FIGMA_EMBED_URL =
  'https://embed.figma.com/proto/PY6rdIm4ZeJ1dfzIoedswU/EEP-WORKS?page-id=136%3A1015&node-id=136-1016&viewport=563%2C45%2C0.17&scaling=min-zoom&content-scaling=fixed&embed-host=share'

const app = express()
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const staticDir = path.join(__dirname, 'static')

app.use(express.static(staticDir))

app.get('/', (_, res) => {
  res.sendFile(path.join(staticDir, 'index.html'))
})

const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
  console.log(`Figma embed served from ${FIGMA_EMBED_URL}`)
})
