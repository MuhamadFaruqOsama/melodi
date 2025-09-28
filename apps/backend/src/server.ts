import type { Hono } from 'hono'

export class Server {
  private app: Hono

  constructor(app: Hono) {
    this.app = app
  }

  public configure() {
    // Index path
    this.app.get('/', (c) => {
      return c.text('Welcome to the API service')
    })

    // // Universal catchall
    // this.app.notFound((c) => {
    //   return serveNotFound(c);
    // });

    // // Error handling
    // this.app.onError((err, c) => {
    //   return serveInternalServerError(c, err);
    // });

    // TODO: or
    // app.notFound(() => {
    //   throw new ApiError(httpStatus.NOT_FOUND, 'Not found')
    // })

    // app.onError(errorHandler)

    // defaultRoutes.forEach((route) => {
    //   app.route(`${route.path}`, route.route)
    // })

    // TODO: add middlewares configuration here
    // const api = this.app.basePath('/v1');

    // // Setup repos
    // const userRepo = new UserRepository();

    // // Setup services
    // const userService = new UserService(userRepo);

    // // Setup worker
    // this.registerWorker(userService);

    // // Setup controllers
    // const authController = new AuthController(userService);

    // // Register routes
    // this.registerUserRoutes(api, authController);
  }

  // private registerUserRoutes(api: Hono, authCtrl: AuthController) {
  //   const user = new Hono();
  //   const authCheck = jwt({ secret: env.SECRET_KEY });

  //   user.get('/me', authCheck, authCtrl.me);
  //   user.post('/login', loginValidator, authCtrl.login);
  //   user.post('/register', registrationValidator, authCtrl.register);

  //   api.route('/user', user);
  // }

  // private registerWorker(userService: UserService) {
  //   const tasker = new Tasker(userService);
  //   const worker = tasker.setup();
  //   if (worker.isRunning()) {
  //     logger.info('Worker is running');
  //   }
  //   this.worker = worker;
  // }

  // public async shutDownWorker() {
  //   await this.worker?.close();
  //   await connection.quit();
  // }
}
