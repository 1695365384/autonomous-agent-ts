/**
 * 自我改进系统
 * 
 * 分析 Agent 的性能并生成改进建议
 */

import { AutonomousAgent, EvaluationResult } from '../agent/AutonomousAgent';
import { Task } from './TaskLoop';

/**
 * 改进建议
 */
export interface ImprovementSuggestion {
  type: 'memory' | 'tools' | 'strategy' | 'performance';
  priority: 'high' | 'medium' | 'low';
  description: string;
  actionable: boolean;
  estimatedImpact: number; // 0.0 - 1.0
}

/**
 * 性能分析报告
 */
export interface PerformanceReport {
  timestamp: Date;
  evaluation: EvaluationResult;
  suggestions: ImprovementSuggestion[];
  trends: {
    memoryGrowth: number;
    taskSuccessRate: number;
    confidenceProgression: number;
  };
}

/**
 * 自我改进系统
 */
export class SelfImprovement {
  private agent: AutonomousAgent;
  private history: PerformanceReport[] = [];

  constructor(agent: AutonomousAgent) {
    this.agent = agent;
  }

  /**
   * 分析性能并生成改进建议
   */
  async analyze(tasks?: Task[]): Promise<PerformanceReport> {
    const evaluation = await this.agent.evaluate();
    const suggestions = this.generateSuggestions(evaluation, tasks);
    const trends = this.calculateTrends();

    const report: PerformanceReport = {
      timestamp: new Date(),
      evaluation,
      suggestions,
      trends,
    };

    this.history.push(report);

    // 保持历史记录在合理范围内
    if (this.history.length > 100) {
      this.history.shift();
    }

    return report;
  }

  /**
   * 生成改进建议
   */
  private generateSuggestions(
    evaluation: EvaluationResult,
    tasks?: Task[]
  ): ImprovementSuggestion[] {
    const suggestions: ImprovementSuggestion[] = [];
    const metrics = evaluation.metrics;

    if (!metrics) {
      return suggestions;
    }

    // 记忆系统建议
    if (metrics.memoryCount < 5) {
      suggestions.push({
        type: 'memory',
        priority: 'high',
        description: 'Increase memory usage to improve context retention',
        actionable: true,
        estimatedImpact: 0.3,
      });
    }

    // 工具系统建议
    if (metrics.toolCount < 3) {
      suggestions.push({
        type: 'tools',
        priority: 'medium',
        description: 'Register more tools to increase capabilities',
        actionable: true,
        estimatedImpact: 0.2,
      });
    }

    // 任务完成建议
    if (tasks && tasks.length > 0) {
      const failedTasks = tasks.filter((t) => t.status === 'failed').length;
      const failureRate = failedTasks / tasks.length;

      if (failureRate > 0.2) {
        suggestions.push({
          type: 'strategy',
          priority: 'high',
          description: `High task failure rate (${(failureRate * 100).toFixed(1)}%). Review task planning`,
          actionable: true,
          estimatedImpact: 0.4,
        });
      }
    }

    // 性能建议
    if (evaluation.confidence < 0.5) {
      suggestions.push({
        type: 'performance',
        priority: 'medium',
        description: 'Low confidence score. Focus on building more context',
        actionable: false,
        estimatedImpact: 0.3,
      });
    }

    // 按优先级排序
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    suggestions.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

    return suggestions;
  }

  /**
   * 计算趋势
   */
  private calculateTrends(): PerformanceReport['trends'] {
    if (this.history.length < 2) {
      return {
        memoryGrowth: 0,
        taskSuccessRate: 0,
        confidenceProgression: 0,
      };
    }

    const recent = this.history.slice(-5);
    const older = this.history.slice(-10, -5);

    // 计算记忆增长
    const recentMemory = recent.reduce(
      (sum, r) => sum + (r.evaluation.metrics?.memoryCount || 0),
      0
    );
    const olderMemory = older.reduce(
      (sum, r) => sum + (r.evaluation.metrics?.memoryCount || 0),
      0
    );
    const memoryGrowth = olderMemory > 0 ? (recentMemory - olderMemory) / olderMemory : 0;

    // 计算置信度进展
    const recentConfidence = recent.reduce(
      (sum, r) => sum + r.evaluation.confidence,
      0
    ) / recent.length;
    const olderConfidence = older.reduce(
      (sum, r) => sum + r.evaluation.confidence,
      0
    ) / older.length;
    const confidenceProgression = recentConfidence - olderConfidence;

    // 任务成功率（从记忆中推断）
    const taskSuccessRate = recentConfidence;

    return {
      memoryGrowth,
      taskSuccessRate,
      confidenceProgression,
    };
  }

  /**
   * 获取历史报告
   */
  getHistory(): PerformanceReport[] {
    return [...this.history];
  }

  /**
   * 获取最新报告
   */
  getLatestReport(): PerformanceReport | undefined {
    return this.history[this.history.length - 1];
  }

  /**
   * 清除历史
   */
  clearHistory(): void {
    this.history = [];
  }
}
