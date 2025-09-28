import type { Hono } from 'hono'
import httpStatus from 'http-status'
import version from './libs/version'
import { errorHandler } from './middlewares/error-handler'
import { ApiError } from './utils/api-error'
import { response } from './utils/response'

export class Server {
  private app: Hono

  constructor(app: Hono) {
    this.app = app
  }

  public configure() {
    // Index path
    this.app.get('/', (c) => {
      return response({
        c,
        data: {
          version: version(),
          name: 'Wiyora Technology API',
          github: 'https://github.com/wiyora',
          website: 'https://wiyoratechnology.com',
        },
      })
    })

    // Universal catchall
    this.app.notFound(() => {
      throw new ApiError(httpStatus.NOT_FOUND, 'Not found')
    })

    this.app.onError(errorHandler)

    // defaultRoutes.forEach((route) => {
    //   app.route(`${route.path}`, route.route)
    // })

    // TODO: add middlewares configuration here
  }
}
