import { AgentMemory } from '../src/memory';

describe('AgentMemory', () => {
  it('should store and retrieve values', () => {
    const memory = new AgentMemory();
    memory.set('key', 'value');
    expect(memory.get('key')).toBe('value');
  });
});

