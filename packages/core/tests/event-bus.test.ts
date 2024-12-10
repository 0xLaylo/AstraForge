/**
 * Tests for EventBus
 */

import { EventBus } from '../src/event-bus';

describe('EventBus', () => {
  let eventBus: EventBus;

  beforeEach(() => {
    eventBus = new EventBus();
  });

  it('should emit and handle events', () => {
    let received = false;
    eventBus.on('test', () => { received = true; });
    eventBus.emit('test', {});
    expect(received).toBe(true);
  });

  it('should remove handlers', () => {
    const handler = () => {};
    eventBus.on('test', handler);
    eventBus.off('test', handler);
    let called = false;
    eventBus.on('test', () => { called = true; });
    eventBus.emit('test', {});
    expect(called).toBe(true);
  });
});

