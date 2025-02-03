/**
 * Exponential backoff utility
 */

export class ExponentialBackoff {
  private baseDelay: number;
  private maxDelay: number;
  private multiplier: number;

  constructor(baseDelay: number = 1000, maxDelay: number = 30000, multiplier: number = 2) {
    this.baseDelay = baseDelay;
    this.maxDelay = maxDelay;
    this.multiplier = multiplier;
  }

  delay(attempt: number): number {
    const delay = this.baseDelay * Math.pow(this.multiplier, attempt);
    return Math.min(delay, this.maxDelay);
  }

  async wait(attempt: number): Promise<void> {
    const delay = this.delay(attempt);
    return new Promise(resolve => setTimeout(resolve, delay));
  }
}

