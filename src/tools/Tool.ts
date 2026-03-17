/**
 * Tool 基类
 * 
 * 所有工具的基类，定义工具的标准接口
 */

export interface ToolResult<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface ToolOptions {
  name: string;
  description: string;
  parameters?: Record<string, unknown>;
}

export abstract class Tool<TInput = unknown, TOutput = unknown> {
  readonly name: string;
  readonly description: string;
  readonly parameters?: Record<string, unknown>;

  constructor(options: ToolOptions) {
    this.name = options.name;
    this.description = options.description;
    this.parameters = options.parameters;
  }

  /**
   * 执行工具
   */
  abstract execute(input: TInput): Promise<ToolResult<TOutput>>;

  /**
   * 验证输入
   */
  validate(input: unknown): input is TInput {
    return true;
  }

  /**
   * 工具描述（用于 LLM 调用）
   */
  toString(): string {
    return `${this.name}: ${this.description}`;
  }
}
