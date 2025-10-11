import { Hono } from 'hono'
import { googleCallback, googleRedirect } from './controller'

const app = new Hono()

app.get('/google', googleRedirect)
app.get('/google/callback', googleCallback)

export default app
