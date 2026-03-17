/**
 * Autonomous Agent Framework
 * 
 * 基于 pi-mono 的自主智能体框架
 */

// Agent
export { AutonomousAgent, AutonomousAgentOptions, EvaluationResult } from './agent/AutonomousAgent';

// Memory
export { Memory } from './memory/Memory';

// Tools
export { Tool, ToolResult, ToolOptions } from './tools/Tool';
export { ToolRegistry } from './tools/ToolRegistry';
export { CalculatorTool, TextTool, TimeTool, registerBuiltinTools } from './tools/builtin';

// Meta
export { TaskLoop, Task, TaskStatus, TaskExecutor, TaskLoopOptions } from './meta/TaskLoop';
export { SelfImprovement, ImprovementSuggestion, PerformanceReport } from './meta/SelfImprovement';

// Version
export const VERSION = '0.1.0';
