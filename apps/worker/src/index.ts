/**
 * Worker entry point
 */

import { TaskQueue } from './queue';
import { TaskProcessor } from './processor';

async function main() {
  const queue = new TaskQueue();
  const processor = new TaskProcessor(queue);
  
  console.log('Worker started');
  // Worker loop
}

main().catch(console.error);

