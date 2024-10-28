/**
 * Queue worker for async tasks
 */

export interface Task {
  id: string;
  type: string;
  payload: unknown;
}

export class TaskQueue {
  private queue: Task[] = [];
  private processing: boolean = false;

  async enqueue(task: Task): Promise<void> {
    this.queue.push(task);
    if (!this.processing) {
      this.process();
    }
  }

  private async process(): Promise<void> {
    this.processing = true;
    while (this.queue.length > 0) {
      const task = this.queue.shift();
      if (task) {
        await this.executeTask(task);
      }
    }
    this.processing = false;
  }

  private async executeTask(task: Task): Promise<void> {
    // Task execution logic
    console.log(`Executing task ${task.id}`);
  }
}

