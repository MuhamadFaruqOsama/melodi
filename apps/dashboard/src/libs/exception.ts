class Unauthorized extends Error {
  constructor(message = 'Unauthorized') {
    super(message)
  }
}

class InternalServerError extends Error {
  constructor(message = 'Internal Server Error') {
    super(message)
  }
}

export { InternalServerError, Unauthorized }
