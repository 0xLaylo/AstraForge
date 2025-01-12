/**
 * Middleware system
 */

export interface Middleware {
  execute(context: unknown, next: () => Promise<unknown>): Promise<unknown>;
}

export class MiddlewarePipeline {
  private middlewares: Middleware[] = [];

  add(middleware: Middleware): void {
    this.middlewares.push(middleware);
  }

  async execute(context: unknown): Promise<unknown> {
    let index = 0;
    const next = async (): Promise<unknown> => {
      if (index < this.middlewares.length) {
        const middleware = this.middlewares[index++];
        return await middleware.execute(context, next);
      }
      return context;
    };
    return await next();
  }
}

