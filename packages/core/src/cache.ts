/**
 * Simple in-memory cache
 */

export class Cache<T> {
  private store: Map<string, { value: T; expires: number }> = new Map();

  set(key: string, value: T, ttl: number = 3600000): void {
    const expires = Date.now() + ttl;
    this.store.set(key, { value, expires });
  }

  get(key: string): T | undefined {
    const item = this.store.get(key);
    if (!item) {
      return undefined;
    }
    if (Date.now() > item.expires) {
      this.store.delete(key);
      return undefined;
    }
    return item.value;
  }

  delete(key: string): boolean {
    return this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
  }
}

