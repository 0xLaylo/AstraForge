/**
 * Task queue implementation
 */

export interface QueueItem<T> {
  id: string;
  data: T;
  priority: number;
  createdAt: Date;
}

export class PriorityQueue<T> {
  private items: QueueItem<T>[] = [];

  enqueue(item: QueueItem<T>): void {
    this.items.push(item);
    this.items.sort((a, b) => b.priority - a.priority);
  }

  dequeue(): QueueItem<T> | undefined {
    return this.items.shift();
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }
}

