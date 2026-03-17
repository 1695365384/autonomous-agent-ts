import { Agent } from '@mariozechner/pi-agent-core';
import { Memory } from '../memory/Memory';
import { ToolRegistry, registerBuiltinTools } from '../tools';

/**
 * Configuration options for AutonomousAgent
 */
export interface AutonomousAgentOptions {
  name?: string;
  model?: string;
  enableBuiltinTools?: boolean;
}

/**
 * Evaluation result
 */
export interface EvaluationResult {
  success: boolean;
  confidence: number;
  feedback: string;
  metrics?: {
    memoryCount: number;
    toolCount: number;
    tasksCompleted: number;
  };
}

/**
 * Autonomous agent with memory, tools, and self-evaluation capabilities
 */
export class AutonomousAgent extends Agent {
  readonly name: string;
  readonly memory: Memory;
  readonly tools: ToolRegistry;
  private tasksCompleted: number = 0;

  constructor(options: AutonomousAgentOptions = {}) {
    super({
      name: options.name || `Agent-${Date.now()}`,
      model: options.model || 'claude-3-5-sonnet-20241022',
    });
    
    this.name = options.name || `Agent-${Date.now()}`;
    this.memory = new Memory();
    this.tools = new ToolRegistry();
    
    // 注册内置工具
    if (options.enableBuiltinTools !== false) {
      registerBuiltinTools(this.tools);
    }
  }

  /**
   * Execute a tool
   */
  async useTool<TInput = unknown, TOutput = unknown>(
    toolName: string,
    input: TInput
  ): Promise<{ success: boolean; data?: TOutput; error?: string }> {
    this.tasksCompleted++;
    return this.tools.execute<TInput, TOutput>(toolName, input);
  }

  /**
   * Evaluate the agent's own performance
   */
  async evaluate(): Promise<EvaluationResult> {
    const memoryCount = this.memory.size();
    const toolCount = this.tools.size();

    // 计算置信度（基于记忆和任务完成情况）
    const memoryScore = Math.min(memoryCount / 10, 0.4);
    const toolScore = Math.min(toolCount / 5, 0.3);
    const taskScore = Math.min(this.tasksCompleted / 10, 0.3);
    const confidence = memoryScore + toolScore + taskScore;

    // 生成反馈
    const feedback = this.generateFeedback(memoryCount, toolCount, this.tasksCompleted);

    return {
      success: true,
      confidence: Math.min(confidence, 1),
      feedback,
      metrics: {
        memoryCount,
        toolCount,
        tasksCompleted: this.tasksCompleted,
      },
    };
  }

  /**
   * Generate performance feedback
   */
  private generateFeedback(
    memoryCount: number,
    toolCount: number,
    tasksCompleted: number
  ): string {
    const parts: string[] = [];

    if (memoryCount === 0) {
      parts.push('No memories stored yet');
    } else if (memoryCount < 5) {
      parts.push(`Limited memory (${memoryCount} items)`);
    } else {
      parts.push(`Good memory capacity (${memoryCount} items)`);
    }

    if (toolCount === 0) {
      parts.push('no tools available');
    } else {
      parts.push(`${toolCount} tools ready`);
    }

    if (tasksCompleted === 0) {
      parts.push('no tasks executed');
    } else {
      parts.push(`${tasksCompleted} tasks completed`);
    }

    return parts.join(', ') + '.';
  }

  /**
   * Get agent status
   */
  getStatus(): {
    name: string;
    memory: number;
    tools: number;
    tasksCompleted: number;
  } {
    return {
      name: this.name,
      memory: this.memory.size(),
      tools: this.tools.size(),
      tasksCompleted: this.tasksCompleted,
    };
  }
}
