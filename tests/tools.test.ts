/**
 * 工具系统测试
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { ToolRegistry } from '../src/tools/ToolRegistry';
import { Tool, ToolResult } from '../src/tools/Tool';
import { CalculatorTool, TextTool, TimeTool, registerBuiltinTools } from '../src/tools/builtin';

describe('ToolRegistry', () => {
  let registry: ToolRegistry;

  beforeEach(() => {
    registry = new ToolRegistry();
  });

  describe('registration', () => {
    it('should register a tool', () => {
      const tool = new CalculatorTool();
      registry.register(tool);
      
      expect(registry.has('calculator')).toBe(true);
      expect(registry.size()).toBe(1);
    });

    it('should throw error when registering duplicate tool', () => {
      const tool = new CalculatorTool();
      registry.register(tool);
      
      expect(() => registry.register(tool)).toThrow('already registered');
    });

    it('should unregister a tool', () => {
      const tool = new CalculatorTool();
      registry.register(tool);
      
      expect(registry.unregister('calculator')).toBe(true);
      expect(registry.has('calculator')).toBe(false);
    });
  });

  describe('execution', () => {
    it('should execute calculator tool', async () => {
      registry.register(new CalculatorTool());
      
      const result = await registry.execute('calculator', '2+2');
      
      expect(result.success).toBe(true);
      expect(result.data).toBe(4);
    });

    it('should return error for non-existent tool', async () => {
      const result = await registry.execute('nonexistent', 'input');
      
      expect(result.success).toBe(false);
      expect(result.error).toContain('not found');
    });

    it('should return error for invalid input', async () => {
      const tool = new CalculatorTool();
      registry.register(tool);
      
      const result = await registry.execute('calculator', 123 as any);
      
      expect(result.success).toBe(false);
      expect(result.error).toContain('Invalid input');
    });
  });

  describe('listing', () => {
    it('should list all registered tools', () => {
      registry.register(new CalculatorTool());
      registry.register(new TextTool());
      
      const list = registry.list();
      
      expect(list).toContain('calculator');
      expect(list).toContain('text');
      expect(list.length).toBe(2);
    });

    it('should describe all tools', () => {
      registry.register(new CalculatorTool());
      
      const description = registry.describe();
      
      expect(description).toContain('calculator');
      expect(description).toContain('Available tools');
    });
  });
});

describe('CalculatorTool', () => {
  let tool: CalculatorTool;

  beforeEach(() => {
    tool = new CalculatorTool();
  });

  it('should evaluate basic expressions', async () => {
    const result = await tool.execute('2+2');
    expect(result.success).toBe(true);
    expect(result.data).toBe(4);
  });

  it('should evaluate complex expressions', async () => {
    const result = await tool.execute('3*4/2');
    expect(result.success).toBe(true);
    expect(result.data).toBe(6);
  });

  it('should reject invalid characters', async () => {
    const result = await tool.execute('2+alert(1)');
    expect(result.success).toBe(false);
    expect(result.error).toContain('Invalid characters');
  });

  it('should validate string input', () => {
    expect(tool.validate('2+2')).toBe(true);
    expect(tool.validate(123)).toBe(false);
  });
});

describe('TextTool', () => {
  let tool: TextTool;

  beforeEach(() => {
    tool = new TextTool();
  });

  it('should convert to uppercase', async () => {
    const result = await tool.execute({ text: 'hello', operation: 'uppercase' });
    expect(result.success).toBe(true);
    expect(result.data).toBe('HELLO');
  });

  it('should convert to lowercase', async () => {
    const result = await tool.execute({ text: 'HELLO', operation: 'lowercase' });
    expect(result.success).toBe(true);
    expect(result.data).toBe('hello');
  });

  it('should reverse text', async () => {
    const result = await tool.execute({ text: 'hello', operation: 'reverse' });
    expect(result.success).toBe(true);
    expect(result.data).toBe('olleh');
  });

  it('should get text length', async () => {
    const result = await tool.execute({ text: 'hello', operation: 'length' });
    expect(result.success).toBe(true);
    expect(result.data).toBe(5);
  });

  it('should reject invalid operation', async () => {
    const result = await tool.execute({ text: 'hello', operation: 'invalid' as any });
    expect(result.success).toBe(false);
    expect(result.error).toContain('Unknown operation');
  });
});

describe('TimeTool', () => {
  let tool: TimeTool;

  beforeEach(() => {
    tool = new TimeTool();
  });

  it('should get current time', async () => {
    const result = await tool.execute('now');
    expect(result.success).toBe(true);
    expect(typeof result.data).toBe('string');
    expect(result.data).toMatch(/^\d{4}-\d{2}-\d{2}T/); // ISO format
  });

  it('should get current date', async () => {
    const result = await tool.execute('date');
    expect(result.success).toBe(true);
    expect(typeof result.data).toBe('string');
  });

  it('should get timestamp', async () => {
    const result = await tool.execute('timestamp');
    expect(result.success).toBe(true);
    expect(typeof result.data).toBe('string');
    expect(Number(result.data)).toBeGreaterThan(0);
  });

  it('should reject unknown command', async () => {
    const result = await tool.execute('invalid');
    expect(result.success).toBe(false);
    expect(result.error).toContain('Unknown command');
  });
});

describe('registerBuiltinTools', () => {
  it('should register all builtin tools', () => {
    const registry = new ToolRegistry();
    registerBuiltinTools(registry);
    
    expect(registry.has('calculator')).toBe(true);
    expect(registry.has('text')).toBe(true);
    expect(registry.has('time')).toBe(true);
    expect(registry.size()).toBe(3);
  });
});
