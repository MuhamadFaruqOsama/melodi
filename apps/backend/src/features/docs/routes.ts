import { swaggerUI } from '@hono/swagger-ui'
import { Hono } from 'hono'
import { openAPIRouteHandler } from 'hono-openapi'
import { basicAuth } from 'hono/basic-auth'
import config from '@/libs/config'
import version from '@/libs/version'

const app = new Hono()
const conf = config()

if (conf.SWAGGER_PASSWORD !== '' && conf.SWAGGER_USER !== '') {
  app.use('/*', basicAuth({
    username: conf.SWAGGER_USER,
    password: conf.SWAGGER_PASSWORD,
    realm: 'Swagger UI',
  }))
}

app.get(
  '/',
  swaggerUI({
    url: '/docs/openapi',
  }),
)

app.get(
  '/openapi',
  openAPIRouteHandler(app, {
    documentation: {
      info: {
        title: 'Wiyora Technology',
        version: version(),
        description: 'Core API',
        contact: {
          email: 'wiyoratechnology@gmail.com',
          name: 'Wiyora Technology',
          url: 'https://wiyoratechnology.com',
        },
      },
    },
  }),
)

export default app
