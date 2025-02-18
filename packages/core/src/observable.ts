/**
 * Observable pattern implementation
 */

export type Observer<T> = (data: T) => void;

export class Observable<T> {
  private observers: Set<Observer<T>> = new Set();

  subscribe(observer: Observer<T>): () => void {
    this.observers.add(observer);
    return () => this.observers.delete(observer);
  }

  notify(data: T): void {
    this.observers.forEach(observer => observer(data));
  }
}

