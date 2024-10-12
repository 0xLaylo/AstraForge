/**
 * Agent memory management
 */

export class AgentMemory {
  private storage: Map<string, unknown> = new Map();

  set(key: string, value: unknown): void {
    this.storage.set(key, value);
  }

  get(key: string): unknown | undefined {
    return this.storage.get(key);
  }

  clear(): void {
    this.storage.clear();
  }
}

