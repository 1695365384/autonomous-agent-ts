/**
 * Meta 模块测试
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { AutonomousAgent } from '../src/agent/AutonomousAgent';
import { TaskLoop } from '../src/meta/TaskLoop';
import { SelfImprovement } from '../src/meta/SelfImprovement';

describe('TaskLoop', () => {
  let agent: AutonomousAgent;
  let taskLoop: TaskLoop;

  beforeEach(() => {
    agent = new AutonomousAgent({ name: 'TestAgent' });
    taskLoop = new TaskLoop(agent);
  });

  describe('task management', () => {
    it('should add a task', () => {
      const task = taskLoop.addTask('Test task');
      
      expect(task.id).toBeDefined();
      expect(task.description).toBe('Test task');
      expect(task.status).toBe('pending');
      expect(task.retries).toBe(0);
    });

    it('should get a task by id', () => {
      const task = taskLoop.addTask('Test task');
      const retrieved = taskLoop.getTask(task.id);
      
      expect(retrieved).toBeDefined();
      expect(retrieved?.id).toBe(task.id);
    });

    it('should list all tasks', () => {
      taskLoop.addTask('Task 1');
      taskLoop.addTask('Task 2');
      
      const tasks = taskLoop.getAllTasks();
      
      expect(tasks.length).toBe(2);
    });
  });

  describe('task execution', () => {
    it('should execute a task', async () => {
      const task = taskLoop.addTask('calculator', '2+2');
      const result = await taskLoop.executeTask(task.id);
      
      expect(result.status).toBe('completed');
      expect(result.result).toBe(4);
    });

    it('should handle task failure', async () => {
      const task = taskLoop.addTask('nonexistent-tool', undefined, { maxRetries: 1 });
      const result = await taskLoop.executeTask(task.id);
      
      expect(result.status).toBe('failed');
      expect(result.error).toBeDefined();
    });

    it('should retry failed tasks', async () => {
      const task = taskLoop.addTask('nonexistent-tool', undefined, { maxRetries: 2 });
      
      // 第一次执行
      await taskLoop.executeTask(task.id);
      expect(task.retries).toBe(1);
      expect(task.status).toBe('pending');
      
      // 第二次执行
      await taskLoop.executeTask(task.id);
      expect(task.retries).toBe(2);
      expect(task.status).toBe('failed');
    });
  });

  describe('task loop', () => {
    it('should run task loop', async () => {
      taskLoop.addTask('calculator', '1+1');
      
      const result = await taskLoop.run({ maxIterations: 1 });
      
      expect(result.iterations).toBe(1);
      expect(result.tasksCompleted).toBe(1);
      expect(result.finalEvaluation).toBeDefined();
    });

    it('should stop when no pending tasks', async () => {
      const result = await taskLoop.run({ maxIterations: 10 });
      
      expect(result.iterations).toBe(1); // 第一轮就发现没有任务
      expect(result.tasksCompleted).toBe(0);
    });

    it('should call progress callback', async () => {
      const progressCalls: Array<{ iteration: number; confidence: number }> = [];
      
      taskLoop.addTask('calculator', '3+3');
      
      await taskLoop.run({
        maxIterations: 2,
        onProgress: (iteration, evaluation) => {
          progressCalls.push({ iteration, confidence: evaluation.confidence });
        },
      });
      
      expect(progressCalls.length).toBeGreaterThan(0);
      expect(progressCalls[0].iteration).toBe(1);
    });
  });

  describe('task cleanup', () => {
    it('should clear completed tasks', async () => {
      taskLoop.addTask('calculator', '5+5');
      await taskLoop.executeTask(taskLoop.getAllTasks()[0].id);
      
      const cleared = taskLoop.clearCompleted();
      
      expect(cleared).toBe(1);
      expect(taskLoop.getAllTasks().length).toBe(0);
    });
  });
});

describe('SelfImprovement', () => {
  let agent: AutonomousAgent;
  let improvement: SelfImprovement;

  beforeEach(() => {
    agent = new AutonomousAgent({ name: 'TestAgent' });
    improvement = new SelfImprovement(agent);
  });

  describe('performance analysis', () => {
    it('should analyze performance', async () => {
      const report = await improvement.analyze();
      
      expect(report.timestamp).toBeDefined();
      expect(report.evaluation).toBeDefined();
      expect(report.suggestions).toBeDefined();
      expect(Array.isArray(report.suggestions)).toBe(true);
      expect(report.trends).toBeDefined();
    });

    it('should generate suggestions', async () => {
      const report = await improvement.analyze();
      
      // 新 agent 应该有改进建议
      expect(report.suggestions.length).toBeGreaterThan(0);
    });

    it('should prioritize suggestions', async () => {
      agent.memory.remember('test', 'value');
      const report = await improvement.analyze();
      
      const priorities = report.suggestions.map(s => s.priority);
      const hasHighPriority = priorities.includes('high');
      
      // 建议应该包含优先级
      expect(report.suggestions[0].priority).toBeDefined();
    });
  });

  describe('history tracking', () => {
    it('should track history', async () => {
      await improvement.analyze();
      await improvement.analyze();
      
      const history = improvement.getHistory();
      
      expect(history.length).toBe(2);
    });

    it('should get latest report', async () => {
      await improvement.analyze();
      const latest = improvement.getLatestReport();
      
      expect(latest).toBeDefined();
    });

    it('should clear history', async () => {
      await improvement.analyze();
      improvement.clearHistory();
      
      const history = improvement.getHistory();
      
      expect(history.length).toBe(0);
    });
  });

  describe('trends', () => {
    it('should calculate trends', async () => {
      // 第一次分析
      await improvement.analyze();
      
      // 添加一些记忆
      agent.memory.remember('key1', 'value1');
      agent.memory.remember('key2', 'value2');
      
      // 第二次分析
      const report = await improvement.analyze();
      
      expect(report.trends.memoryGrowth).toBeDefined();
      expect(report.trends.confidenceProgression).toBeDefined();
      expect(report.trends.taskSuccessRate).toBeDefined();
    });

    it('should handle insufficient history', async () => {
      const report = await improvement.analyze();
      
      // 第一次分析，趋势应该都是 0
      expect(report.trends.memoryGrowth).toBe(0);
      expect(report.trends.confidenceProgression).toBe(0);
    });
  });
});
