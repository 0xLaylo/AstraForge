/**
 * Task scheduler
 */

import { Task } from './queue';

export class TaskScheduler {
  private scheduledTasks: Map<string, NodeJS.Timeout> = new Map();

  schedule(taskId: string, task: Task, delay: number): void {
    const timeout = setTimeout(() => {
      // Execute task
      this.scheduledTasks.delete(taskId);
    }, delay);
    this.scheduledTasks.set(taskId, timeout);
  }

  cancel(taskId: string): boolean {
    const timeout = this.scheduledTasks.get(taskId);
    if (timeout) {
      clearTimeout(timeout);
      this.scheduledTasks.delete(taskId);
      return true;
    }
    return false;
  }
}

