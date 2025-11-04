import type { Hono } from 'hono'
import type { EnvVarsSchemaType } from '@/libs/config'
import { swaggerUI } from '@hono/swagger-ui'
import { openAPIRouteHandler } from 'hono-openapi'
import { basicAuth } from 'hono/basic-auth'
import config from '@/libs/config'
import version from '@/libs/version'

class Docs {
  private app: Hono
  private conf: EnvVarsSchemaType
  private basePath: string

  constructor(app: Hono, basePath = '/docs') {
    this.app = app
    this.conf = config()
    this.basePath = basePath

    return this
  }

  public routes() {
    const username = this.conf.SWAGGER_USER
    const password = this.conf.SWAGGER_PASSWORD

    if (username !== '' || password !== '') {
      this.app.use(`${this.basePath}/*`, basicAuth({
        username,
        password,
        realm: 'Swagger UI',
      }))
    }

    this.app.get(
      `${this.basePath}`,
      swaggerUI({
        url: `${this.basePath}/openapi`,
      }),
    )

    this.app.get(
      `${this.basePath}/openapi`,
      openAPIRouteHandler(this.app, {
        documentation: {
          components: {
            securitySchemes: {
              bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
              },
            },
          },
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
  }
}

export default Docs
