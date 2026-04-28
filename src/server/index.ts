import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serve } from '@hono/node-server'

const app = new Hono()

app.use('*', cors({ origin: 'http://localhost:5173' }))

// ── In-memory preset store (no DB needed for a playground) ──────────────────
interface Preset {
  id:   string
  name: string
  fieldStrength: number
  fieldRadius:   number
}

const presets: Preset[] = [
  { id: 'tight',    name: 'Tight / Professional', fieldStrength: 0.2, fieldRadius: 120 },
  { id: 'balanced', name: 'Balanced',             fieldStrength: 0.5, fieldRadius: 200 },
  { id: 'playful',  name: 'Playful / Organic',    fieldStrength: 0.8, fieldRadius: 350 },
  { id: 'max',      name: 'Maximum Chaos',        fieldStrength: 1.0, fieldRadius: 500 },
]

app.get('/api/presets', c => c.json(presets))

app.post('/api/presets', async c => {
  const body = await c.req.json<Omit<Preset, 'id'>>()
  const newPreset: Preset = { id: crypto.randomUUID(), ...body }
  presets.push(newPreset)
  return c.json(newPreset, 201)
})

app.delete('/api/presets/:id', c => {
  const { id } = c.req.param()
  const idx = presets.findIndex(p => p.id === id)
  if (idx === -1) return c.json({ error: 'Not found' }, 404)
  presets.splice(idx, 1)
  return c.json({ ok: true })
})

// ── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', c => c.json({ status: 'ok', ts: new Date().toISOString() }))

serve({ fetch: app.fetch, port: 3001 }, info => {
  console.log(`⚡ Hono API running on http://localhost:${info.port}`)
})
