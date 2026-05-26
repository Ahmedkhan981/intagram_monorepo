export class HttpException extends Error {
  public statusCode: number;
  public override message: string;
  public description?: string;
  public override cause?: any;

  constructor(
    response: string | { message: string; error?: string },
    statusCode: number,
    options?: { description?: string; cause?: any },
  ) {
    super(typeof response === "string" ? response : response.message);

    this.statusCode = statusCode;

    this.message = typeof response === "string" ? response : response.message;

    this.description =
      typeof response === "object" ? response.error : undefined;

    if (options?.description) this.description = options.description;
    if (options?.cause) this.cause = options.cause;

    (Error as any).captureStackTrace(this, this.constructor);
  }
}