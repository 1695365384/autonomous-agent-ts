/**
 * 任务循环系统
 * 
 * 实现 Agent 的自主任务执行和迭代改进
 */

import { AutonomousAgent, EvaluationResult } from '../agent/AutonomousAgent';
import { ToolResult } from '../tools/Tool';

/**
 * 任务状态
 */
export type TaskStatus = 'pending' | 'running' | 'completed' | 'failed';

/**
 * 任务定义
 */
export interface Task {
  id: string;
  description: string;
  input?: unknown;
  status: TaskStatus;
  result?: unknown;
  error?: string;
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  retries: number;
  maxRetries: number;
}

/**
 * 任务执行器
 */
export type TaskExecutor<TInput = unknown, TOutput = unknown> = (
  input: TInput
) => Promise<ToolResult<TOutput>>;

/**
 * 任务循环配置
 */
export interface TaskLoopOptions {
  maxIterations?: number;
  improvementThreshold?: number;
  onProgress?: (iteration: number, evaluation: EvaluationResult) => void;
}

/**
 * 任务循环系统
 */
export class TaskLoop {
  private agent: AutonomousAgent;
  private tasks: Map<string, Task> = new Map();
  private iterationCount: number = 0;

  constructor(agent: AutonomousAgent) {
    this.agent = agent;
  }

  /**
   * 添加任务
   */
  addTask(
    description: string,
    input?: unknown,
    options?: { maxRetries?: number }
  ): Task {
    const task: Task = {
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      description,
      input,
      status: 'pending',
      createdAt: new Date(),
      retries: 0,
      maxRetries: options?.maxRetries ?? 3,
    };

    this.tasks.set(task.id, task);
    return task;
  }

  /**
   * 执行任务
   */
  async executeTask(taskId: string): Promise<Task> {
    const task = this.tasks.get(taskId);
    if (!task) {
      throw new Error(`Task ${taskId} not found`);
    }

    task.status = 'running';
    task.startedAt = new Date();

    try {
      // 尝试使用工具执行任务
      const result = await this.agent.useTool(task.description, task.input);

      if (result.success) {
        task.status = 'completed';
        task.result = result.data;
        task.completedAt = new Date();

        // 存储到记忆
        this.agent.memory.remember(`task:${task.id}`, {
          description: task.description,
          result: result.data,
          completedAt: task.completedAt,
        });
      } else {
        throw new Error(result.error || 'Task execution failed');
      }
    } catch (error) {
      task.retries++;
      
      if (task.retries >= task.maxRetries) {
        task.status = 'failed';
        task.error = error instanceof Error ? error.message : String(error);
        task.completedAt = new Date();
      } else {
        task.status = 'pending';
      }
    }

    return task;
  }

  /**
   * 运行任务循环
   */
  async run(options?: TaskLoopOptions): Promise<{
    iterations: number;
    tasksCompleted: number;
    tasksFailed: number;
    finalEvaluation: EvaluationResult;
  }> {
    const maxIterations = options?.maxIterations ?? 10;
    const improvementThreshold = options?.improvementThreshold ?? 0.1;

    let lastConfidence = 0;
    let iterations = 0;

    while (iterations < maxIterations) {
      iterations++;
      this.iterationCount++;

      // 执行所有待处理任务
      const pendingTasks = Array.from(this.tasks.values()).filter(
        (t) => t.status === 'pending'
      );

      if (pendingTasks.length === 0) {
        break; // 没有更多任务
      }

      for (const task of pendingTasks) {
        await this.executeTask(task.id);
      }

      // 自我评估
      const evaluation = await this.agent.evaluate();

      // 进度回调
      if (options?.onProgress) {
        options.onProgress(iterations, evaluation);
      }

      // 检查改进
      const improvement = evaluation.confidence - lastConfidence;
      
      if (improvement < improvementThreshold && iterations > 1) {
        // 没有明显改进，停止迭代
        break;
      }

      lastConfidence = evaluation.confidence;
    }

    // 统计结果
    const tasks = Array.from(this.tasks.values());
    const tasksCompleted = tasks.filter((t) => t.status === 'completed').length;
    const tasksFailed = tasks.filter((t) => t.status === 'failed').length;

    const finalEvaluation = await this.agent.evaluate();

    return {
      iterations,
      tasksCompleted,
      tasksFailed,
      finalEvaluation,
    };
  }

  /**
   * 获取任务状态
   */
  getTask(taskId: string): Task | undefined {
    return this.tasks.get(taskId);
  }

  /**
   * 获取所有任务
   */
  getAllTasks(): Task[] {
    return Array.from(this.tasks.values());
  }

  /**
   * 清除已完成/失败的任务
   */
  clearCompleted(): number {
    let cleared = 0;
    for (const [id, task] of this.tasks.entries()) {
      if (task.status === 'completed' || task.status === 'failed') {
        this.tasks.delete(id);
        cleared++;
      }
    }
    return cleared;
  }
}
