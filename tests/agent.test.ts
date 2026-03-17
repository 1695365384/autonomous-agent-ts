import { describe, it, expect } from 'vitest';
import { AutonomousAgent } from '../src/agent/AutonomousAgent';
import { Memory } from '../src/memory/Memory';

describe('Memory', () => {
  it('should store and retrieve information', () => {
    const memory = new Memory();
    memory.remember('test-key', 'test-value');
    expect(memory.recall('test-key')).toBe('test-value');
  });

  it('should return undefined for non-existent keys', () => {
    const memory = new Memory();
    expect(memory.recall('non-existent')).toBeUndefined();
  });

  it('should clear a specific memory', () => {
    const memory = new Memory();
    memory.remember('key', 'value');
    expect(memory.has('key')).toBe(true);
    memory.forget('key');
    expect(memory.has('key')).toBe(false);
  });

  it('should clear all memories', () => {
    const memory = new Memory();
    memory.remember('key1', 'value1');
    memory.remember('key2', 'value2');
    expect(memory.size()).toBe(2);
    memory.clear();
    expect(memory.size()).toBe(0);
  });
});

describe('AutonomousAgent', () => {
  describe('initialization', () => {
    it('should create an agent with a name', () => {
      const agent = new AutonomousAgent({ name: 'TestAgent' });
      expect(agent.name).toBe('TestAgent');
    });

    it('should generate a default name if not provided', () => {
      const agent = new AutonomousAgent();
      expect(agent.name).toMatch(/^Agent-\d+$/);
    });

    it('should have a memory instance', () => {
      const agent = new AutonomousAgent();
      expect(agent.memory).toBeInstanceOf(Memory);
    });
  });

  describe('memory integration', () => {
    it('should store and retrieve through agent memory', () => {
      const agent = new AutonomousAgent();
      agent.memory.remember('task', 'write code');
      expect(agent.memory.recall('task')).toBe('write code');
    });
  });

  describe('self-evaluation', () => {
    it('should evaluate its own performance', async () => {
      const agent = new AutonomousAgent();
      const result = await agent.evaluate();
      expect(result.success).toBe(true);
      expect(result.confidence).toBeGreaterThanOrEqual(0);
      expect(result.confidence).toBeLessThanOrEqual(1);
      expect(typeof result.feedback).toBe('string');
    });

    it('should increase confidence with more memories', async () => {
      const agent = new AutonomousAgent();

      const result1 = await agent.evaluate();
      agent.memory.remember('task1', 'value1');
      agent.memory.remember('task2', 'value2');
      agent.memory.remember('task3', 'value3');
      const result2 = await agent.evaluate();

      expect(result2.confidence).toBeGreaterThan(result1.confidence);
    });
  });
});
