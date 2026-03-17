# Autonomous Agent - Implementation Task

你是一个自主智能体项目的开发者。请实现以下功能：

## 任务目标

创建一个基于 pi-mono 框架的自主智能体，具备以下能力：
1. 任务执行
2. 记忆系统
3. 自我评估和改进

## 已完成的准备工作

✅ 项目结构已创建
✅ TypeScript 配置完成
✅ Vitest 测试框架配置完成
✅ pi-mono 依赖已安装（@mariozechner/pi-ai, @mariozechner/pi-agent-core）
✅ 验证了 pi-mono 可以正常导入

## 需要你完成的任务

### 1. 创建 AutonomousAgent 类

文件：`src/agent/AutonomousAgent.ts`

要求：
- 基于 pi-mono 的 Agent 类
- 支持自定义名称
- 集成记忆系统
- 实现自我评估方法
- 导出类和接口

### 2. 创建记忆系统

文件：`src/memory/Memory.ts`

要求：
- 简单的键值存储
- 支持 remember(key, value)
- 支持 recall(key)
- 支持清除记忆

### 3. 更新测试文件

文件：`tests/agent.test.ts`

要求：
- 删除占位符测试
- 添加真实的测试用例
- 测试 Agent 初始化
- 测试记忆系统
- 测试自我评估

### 4. 创建入口文件

文件：`src/index.ts`

要求：
- 导出所有主要类和接口
- 提供清晰的 API 入口

### 5. 运行测试验证

```bash
npm test
```

所有测试必须通过！

## 重要提示

- 使用 TDD 方式：先确保测试失败，再实现代码让测试通过
- 代码要简洁、清晰
- 添加必要的注释
- 遵循 TypeScript 最佳实践

## 项目目录结构

```
autonomous-agent-ts/
├── src/
│   ├── agent/
│   │   └── AutonomousAgent.ts
│   ├── memory/
│   │   └── Memory.ts
│   ├── tools/
│   ├── meta/
│   └── index.ts
├── tests/
│   └── agent.test.ts
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

开始实现吧！🚀
