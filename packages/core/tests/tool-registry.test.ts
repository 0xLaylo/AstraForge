/**
 * Tests for ToolRegistry
 */

import { ToolRegistry, Tool } from '../src/tool-registry';

describe('ToolRegistry', () => {
  let registry: ToolRegistry;

  beforeEach(() => {
    registry = new ToolRegistry();
  });

  it('should register tools', () => {
    const tool: Tool = {
      id: 'test-tool',
      name: 'Test Tool',
      description: 'A test tool',
      parameters: {}
    };
    registry.register(tool);
    expect(registry.get('test-tool')).toEqual(tool);
  });

  it('should list all tools', () => {
    registry.register({ id: '1', name: 'Tool 1', description: '', parameters: {} });
    registry.register({ id: '2', name: 'Tool 2', description: '', parameters: {} });
    expect(registry.list().length).toBe(2);
  });
});

