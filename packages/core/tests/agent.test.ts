/**
 * Tests for AgentOrchestrator
 */

import { AgentOrchestrator } from '../src/index';

describe('AgentOrchestrator', () => {
  it('should register agents', () => {
    const orchestrator = new AgentOrchestrator();
    orchestrator.registerAgent({
      id: 'test-1',
      name: 'Test Agent',
      capabilities: ['test']
    });
    expect(orchestrator.getAgent('test-1')).toBeDefined();
  });
});

