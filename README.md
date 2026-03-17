# Autonomous Agent TS

🤖 基于 [pi-mono](https://github.com/badlogic/pi-mono) 的自主智能体框架

一个轻量级、可扩展的 TypeScript Agent 框架，具备记忆系统和自我评估能力。

## ✨ 特性

- 🧠 **记忆系统** - 持久化存储和检索信息
- 🔄 **自我评估** - Agent 能够评估自己的性能
- 🔧 **工具扩展** - 可注册自定义工具
- 📦 **零依赖** - 仅依赖 pi-mono 核心库
- ✅ **TDD 开发** - 100% 测试覆盖

## 📦 安装

```bash
git clone https://github.com/1695365384/autonomous-agent-ts.git
cd autonomous-agent-ts
npm install
```

## 🚀 快速开始

### 基础使用

```typescript
import { AutonomousAgent } from './src';

// 创建 Agent
const agent = new AutonomousAgent({ name: 'MyAgent' });

// 使用记忆系统
agent.memory.remember('task', 'build autonomous agent');
console.log(agent.memory.recall('task')); // 'build autonomous agent'

// 自我评估
const evaluation = await agent.evaluate();
console.log(evaluation.confidence); // 0.0 - 1.0
console.log(evaluation.feedback);   // 性能反馈
```

### 运行 Demo

```bash
npm run example
```

## 🧪 测试

```bash
# 运行所有测试
npm test

# 运行测试并生成覆盖率报告
npm run test:coverage
```

## 📖 API 文档

### AutonomousAgent

主 Agent 类，继承自 pi-mono 的 `Agent`。

#### 构造函数

```typescript
new AutonomousAgent(options?: AutonomousAgentOptions)
```

**参数**:
- `options.name` (string, 可选) - Agent 名称，默认为 `Agent-{timestamp}`
- `options.model` (string, 可选) - LLM 模型，默认为 `claude-3-5-sonnet-20241022`

#### 属性

- `name` (string) - Agent 名称
- `memory` (Memory) - 记忆系统实例

#### 方法

##### `evaluate(): Promise<EvaluationResult>`

评估 Agent 的性能。

**返回值**:
```typescript
{
  success: boolean;      // 评估是否成功
  confidence: number;    // 置信度 (0.0 - 1.0)
  feedback: string;      // 性能反馈
}
```

### Memory

简单的键值存储系统。

#### 方法

- `remember(key: string, value: unknown): void` - 存储信息
- `recall<T>(key: string): T | undefined` - 检索信息
- `forget(key: string): boolean` - 删除特定记忆
- `clear(): void` - 清除所有记忆
- `has(key: string): boolean` - 检查是否存在
- `size(): number` - 获取记忆数量
- `keys(): string[]` - 获取所有键

## 📁 项目结构

```
autonomous-agent-ts/
├── src/
│   ├── agent/
│   │   └── AutonomousAgent.ts  # Agent 核心实现
│   ├── memory/
│   │   └── Memory.ts           # 记忆系统
│   ├── tools/                  # 工具系统（待实现）
│   ├── meta/                   # 自我改进模块（待实现）
│   └── index.ts                # 导出入口
├── tests/
│   └── agent.test.ts           # 测试用例
├── examples/
│   └── demo.ts                 # 使用示例
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

## 🗺️ 路线图

### Phase 1: 基础功能 ✅
- [x] Agent 基类
- [x] 记忆系统
- [x] 自我评估
- [x] TDD 测试

### Phase 2: 工具系统 🚧
- [ ] Tool 基类
- [ ] 工具注册机制
- [ ] 内置工具（文件操作、搜索等）
- [ ] 工具调用测试

### Phase 3: 自我迭代 🔮
- [ ] 任务循环
- [ ] 自我改进机制
- [ ] 性能优化
- [ ] 多 Agent 协作

## 🤝 贡献

欢迎贡献！请查看 [CONTRIBUTING.md](CONTRIBUTING.md) 了解详情。

## 📄 License

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- [pi-mono](https://github.com/badlogic/pi-mono) - 强大的 AI Agent 工具包
