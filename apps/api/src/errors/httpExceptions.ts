import { HttpException } from "./HttpException";



export class BadRequestException extends HttpException {
  constructor(message: string = "BadRequest", description?: string) {
    super({ message, error: description }, 400);
  }
}

export class UnauthorizedException extends HttpException {
  constructor(message: string = "Unauthorized", description?: string) {
    super({ message, error: description }, 401);
  }
}

export class PaymentRequiredException extends HttpException {
  constructor(message: string = "PaymentRequired", description?: string) {
    super({ message, error: description }, 402);
  }
}

export class ForbiddenException extends HttpException {
  constructor(message: string = "Forbidden", description?: string) {
    super({ message, error: description }, 403);
  }
}

export class NotFoundException extends HttpException {
  constructor(message: string = "NotFound", description?: string) {
    super({ message, error: description }, 404);
  }
}

export class MethodNotAllowedException extends HttpException {
  constructor(message: string = "MethodNotAllowed", description?: string) {
    super({ message, error: description }, 405);
  }
}

export class NotAcceptableException extends HttpException {
  constructor(message: string = "NotAcceptable", description?: string) {
    super({ message, error: description }, 406);
  }
}

export class RequestTimeoutException extends HttpException {
  constructor(message: string = "RequestTimeout", description?: string) {
    super({ message, error: description }, 408);
  }
}

export class ConflictException extends HttpException {
  constructor(message: string = "Conflict", description?: string) {
    super({ message, error: description }, 409);
  }
}

export class GoneException extends HttpException {
  constructor(message: string = "Gone", description?: string) {
    super({ message, error: description }, 410);
  }
}

export class PreconditionFailedException extends HttpException {
  constructor(message: string = "PreconditionFailed", description?: string) {
    super({ message, error: description }, 412);
  }
}

export class PayloadTooLargeException extends HttpException {
  constructor(message: string = "PayloadTooLarge", description?: string) {
    super({ message, error: description }, 413);
  }
}

export class UnsupportedMediaTypeException extends HttpException {
  constructor(message: string = "UnsupportedMediaType", description?: string) {
    super({ message, error: description }, 415);
  }
}

export class UnprocessableEntityException extends HttpException {
  constructor(message: string = "UnprocessableEntity", description?: string) {
    super({ message, error: description }, 422);
  }
}

export class ImATeapotException extends HttpException {
  constructor(message: string = "ImATeapot", description?: string) {
    super({ message, error: description }, 418);
  }
}

export class InternalServerErrorException extends HttpException {
  constructor(message: string = "InternalServerError", description?: string) {
    super({ message, error: description }, 500);
  }
}

export class NotImplementedException extends HttpException {
  constructor(message: string = "NotImplemented", description?: string) {
    super({ message, error: description }, 501);
  }
}

export class BadGatewayException extends HttpException {
  constructor(message: string = "BadGateway", description?: string) {
    super({ message, error: description }, 502);
  }
}

export class ServiceUnavailableException extends HttpException {
  constructor(message: string = "ServiceUnavailable", description?: string) {
    super({ message, error: description }, 503);
  }
}

export class GatewayTimeoutException extends HttpException {
  constructor(message: string = "GatewayTimeout", description?: string) {
    super({ message, error: description }, 504);
  }
}

export class HttpVersionNotSupportedException extends HttpException {
  constructor(message: string = "HttpVersionNotSupported", description?: string) {
    super({ message, error: description }, 505);
  }
}