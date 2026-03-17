/**
 * 内置工具集
 */

import { Tool, ToolResult } from './Tool';

/**
 * 计算器工具
 */
export class CalculatorTool extends Tool<string, number> {
  constructor() {
    super({
      name: 'calculator',
      description: 'Evaluate mathematical expressions (e.g., "2+2", "3*4/2")',
    });
  }

  validate(input: unknown): input is string {
    return typeof input === 'string';
  }

  async execute(expression: string): Promise<ToolResult<number>> {
    try {
      // 安全地评估数学表达式（仅允许数字和基本运算符）
      const sanitized = expression.replace(/[^0-9+\-*/().]/g, '');
      
      if (sanitized !== expression) {
        return {
          success: false,
          error: 'Invalid characters in expression',
        };
      }

      const result = Function(`"use strict"; return (${sanitized})`)();
      
      if (typeof result !== 'number' || !isFinite(result)) {
        return {
          success: false,
          error: 'Expression did not evaluate to a valid number',
        };
      }

      return {
        success: true,
        data: result,
      };
    } catch (error) {
      return {
        success: false,
        error: `Failed to evaluate expression: ${error}`,
      };
    }
  }
}

/**
 * 文本处理工具
 */
export class TextTool extends Tool<
  { text: string; operation: 'uppercase' | 'lowercase' | 'reverse' | 'length' },
  string | number
> {
  constructor() {
    super({
      name: 'text',
      description: 'Process text (uppercase, lowercase, reverse, length)',
    });
  }

  validate(input: unknown): input is { text: string; operation: string } {
    if (typeof input !== 'object' || input === null) return false;
    const { text, operation } = input as Record<string, unknown>;
    return (
      typeof text === 'string' &&
      typeof operation === 'string' &&
      ['uppercase', 'lowercase', 'reverse', 'length'].includes(operation)
    );
  }

  async execute(input: {
    text: string;
    operation: 'uppercase' | 'lowercase' | 'reverse' | 'length';
  }): Promise<ToolResult<string | number>> {
    const { text, operation } = input;

    switch (operation) {
      case 'uppercase':
        return { success: true, data: text.toUpperCase() };
      case 'lowercase':
        return { success: true, data: text.toLowerCase() };
      case 'reverse':
        return { success: true, data: text.split('').reverse().join('') };
      case 'length':
        return { success: true, data: text.length };
      default:
        return { success: false, error: `Unknown operation: ${operation}` };
    }
  }
}

/**
 * 时间工具
 */
export class TimeTool extends Tool<string, string> {
  constructor() {
    super({
      name: 'time',
      description: 'Get current time (input: "now", "date", "timestamp")',
    });
  }

  validate(input: unknown): input is string {
    return typeof input === 'string';
  }

  async execute(command: string): Promise<ToolResult<string>> {
    const now = new Date();

    switch (command.toLowerCase()) {
      case 'now':
        return { success: true, data: now.toISOString() };
      case 'date':
        return { success: true, data: now.toLocaleDateString() };
      case 'timestamp':
        return { success: true, data: now.getTime().toString() };
      default:
        return { success: false, error: `Unknown command: ${command}` };
    }
  }
}

/**
 * 注册所有内置工具
 */
export function registerBuiltinTools(registry: ToolRegistry): void {
  registry.register(new CalculatorTool());
  registry.register(new TextTool());
  registry.register(new TimeTool());
}

// 避免循环引用，使用类型导入
import { ToolRegistry } from './ToolRegistry';
