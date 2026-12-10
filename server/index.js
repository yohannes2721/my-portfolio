import { createServer } from 'node:http'
import { appendFile, mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const serverDirectory = path.dirname(fileURLToPath(import.meta.url))
const projectDirectory = path.resolve(serverDirectory, '..')
const buildDirectory = path.join(projectDirectory, 'dist')
const messagesDirectory = path.join(serverDirectory, 'data')
const messagesFile = path.join(messagesDirectory, 'messages.jsonl')
const maxRequestBytes = 10 * 1024
const port = Number(process.env.PORT) || 3000

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(body))
}

async function readJsonBody(request) {
  const chunks = []
  let bytesRead = 0

  for await (const chunk of request) {
    bytesRead += chunk.length
    if (bytesRead > maxRequestBytes) {
      const error = new Error('Request body is too large.')
      error.statusCode = 413
      throw error
    }
    chunks.push(chunk)
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    const error = new Error('Request body must be valid JSON.')
    error.statusCode = 400
    throw error
  }
}

function validateContact(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  const message = typeof body?.message === 'string' ? body.message.trim() : ''

  if (!name || name.length > 100) {
    return { error: 'Please enter a name between 1 and 100 characters.' }
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Please enter a valid email address.' }
  }
  if (!message || message.length > 5000) {
    return { error: 'Please enter a message between 1 and 5000 characters.' }
  }

  return { name, email, message }
}

async function handleContact(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return sendJson(response, 405, { error: 'Method not allowed.' })
  }

  if (!request.headers['content-type']?.includes('application/json')) {
    return sendJson(response, 415, { error: 'Content-Type must be application/json.' })
  }

  const input = await readJsonBody(request)
  const contact = validateContact(input)
  if (contact.error) {
    return sendJson(response, 400, { error: contact.error })
  }

  await mkdir(messagesDirectory, { recursive: true })
  await appendFile(messagesFile, `${JSON.stringify({ ...contact, receivedAt: new Date().toISOString() })}\n`, 'utf8')
  return sendJson(response, 201, { message: 'Thanks for your message. It has been received.' })
}

async function serveStatic(request, response, pathname) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD')
    return sendJson(response, 405, { error: 'Method not allowed.' })
  }

  let requestedPath
  try {
    requestedPath = decodeURIComponent(pathname)
  } catch {
    return sendJson(response, 400, { error: 'Invalid URL path.' })
  }

  const resolvedPath = path.resolve(buildDirectory, `.${requestedPath}`)
  const relativePath = path.relative(buildDirectory, resolvedPath)
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    return sendJson(response, 403, { error: 'Forbidden.' })
  }

  let filePath = resolvedPath
  try {
    const file = await readFile(filePath)
    response.writeHead(200, {
      'Content-Length': file.length,
      'Content-Type': mimeTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
    })
    return response.end(request.method === 'HEAD' ? undefined : file)
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error
    }
  }

  if (path.extname(requestedPath)) {
    return sendJson(response, 404, { error: 'Not found.' })
  }

  filePath = path.join(buildDirectory, 'index.html')
  try {
    const file = await readFile(filePath)
    response.writeHead(200, {
      'Content-Length': file.length,
      'Content-Type': mimeTypes['.html'],
    })
    return response.end(request.method === 'HEAD' ? undefined : file)
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error
    }
    return sendJson(response, 503, { error: 'Production build not found. Run npm run build first.' })
  }
}

const server = createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://localhost')

    if (pathname === '/api/health' && request.method === 'GET') {
      return sendJson(response, 200, { status: 'ok' })
    }
    if (pathname === '/api/contact') {
      return await handleContact(request, response)
    }
    if (pathname.startsWith('/api/')) {
      return sendJson(response, 404, { error: 'API route not found.' })
    }

    return await serveStatic(request, response, pathname)
  } catch (error) {
    console.error('Request failed:', error)
    if (!response.headersSent) {
      return sendJson(response, error.statusCode || 500, {
        error: error.statusCode ? error.message : 'An unexpected server error occurred.',
      })
    }
    response.destroy(error)
  }
})

server.listen(port, '0.0.0.0', () => {
  console.log(`Portfolio server listening on port ${port}`)
})
