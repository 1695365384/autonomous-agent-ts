import { Agent } from '@mariozechner/pi-agent-core';
import { Memory } from '../memory/Memory';

/**
 * Configuration options for AutonomousAgent
 */
export interface AutonomousAgentOptions {
  name?: string;
  model?: string;
}

/**
 * Autonomous agent with memory and self-evaluation capabilities
 */
export class AutonomousAgent extends Agent {
  readonly name: string;
  readonly memory: Memory;

  constructor(options: AutonomousAgentOptions = {}) {
    super({
      name: options.name || `Agent-${Date.now()}`,
      model: options.model || 'claude-3-5-sonnet-20241022',
    });
    this.name = options.name || `Agent-${Date.now()}`;
    this.memory = new Memory();
  }

  /**
   * Evaluate the agent's own performance
   */
  async evaluate(): Promise<{
    success: boolean;
    confidence: number;
    feedback: string;
  }> {
    const memoryCount = this.memory.size();

    // Simple self-evaluation based on memory usage
    const confidence = Math.min(1, memoryCount / 10);
    const feedback = memoryCount > 0
      ? `Agent has accumulated ${memoryCount} memories.`
      : 'Agent has no memories yet.';

    return {
      success: true,
      confidence,
      feedback,
    };
  }
}
