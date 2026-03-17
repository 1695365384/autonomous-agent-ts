/**
 * 工具注册表
 * 
 * 管理和调度所有注册的工具
 */

import { Tool, ToolResult } from './Tool';

export class ToolRegistry {
  private tools: Map<string, Tool<unknown, unknown>> = new Map();

  /**
   * 注册工具
   */
  register(tool: Tool<unknown, unknown>): void {
    if (this.tools.has(tool.name)) {
      throw new Error(`Tool "${tool.name}" is already registered`);
    }
    this.tools.set(tool.name, tool);
  }

  /**
   * 注销工具
   */
  unregister(name: string): boolean {
    return this.tools.delete(name);
  }

  /**
   * 获取工具
   */
  get<TInput = unknown, TOutput = unknown>(
    name: string
  ): Tool<TInput, TOutput> | undefined {
    return this.tools.get(name) as Tool<TInput, TOutput> | undefined;
  }

  /**
   * 执行工具
   */
  async execute<TInput = unknown, TOutput = unknown>(
    name: string,
    input: TInput
  ): Promise<ToolResult<TOutput>> {
    const tool = this.get<TInput, TOutput>(name);
    
    if (!tool) {
      return {
        success: false,
        error: `Tool "${name}" not found`,
      };
    }

    if (!tool.validate(input)) {
      return {
        success: false,
        error: `Invalid input for tool "${name}"`,
      };
    }

    try {
      return await tool.execute(input);
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  /**
   * 列出所有工具
   */
  list(): string[] {
    return Array.from(this.tools.keys());
  }

  /**
   * 获取工具数量
   */
  size(): number {
    return this.tools.size;
  }

  /**
   * 检查工具是否存在
   */
  has(name: string): boolean {
    return this.tools.has(name);
  }

  /**
   * 获取所有工具描述
   */
  describe(): string {
    const descriptions = Array.from(this.tools.values()).map(tool => 
      `  - ${tool.toString()}`
    );
    return `Available tools (${this.tools.size}):\n${descriptions.join('\n')}`;
  }
}
