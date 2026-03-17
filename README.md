# Autonomous Agent TypeScript MVP

基于 [pi-mono](https://github.com/mariozechner/pi-mono) 框架的自主 Agent TypeScript 项目。

## 前置要求

- Node.js >= 20.0.0 (推荐 v24+)
- npm 或 pnpm

## 安装

```bash
npm install
```

## 测试

```bash
npm test
```

运行单次测试：

```bash
npm run test:run
```

## 构建

```bash
npm run build
```

## 运行

```bash
npm start
```

## 项目结构

```
autonomous-agent-ts/
├── src/
│   └── index.ts          # 入口文件
├── tests/
│   └── agent.test.ts     # Agent 测试
├── package.json
├── tsconfig.json         # TypeScript 配置
├── vitest.config.ts      # Vitest 测试配置
└── README.md
```

## 技术栈

- **Runtime**: Node.js v24+
- **Language**: TypeScript 5.9
- **Framework**: pi-mono ( @mariozechner/pi-ai, @mariozechner/pi-agent-core )
- **Testing**: Vitest
- **Build**: TypeScript Compiler

## 验证

✅ pi-mono 包可以正常导入和使用
✅ Agent 类可以正常实例化
✅ 测试框架（Vitest）工作正常

## 下一步

- [ ] 实现 Agent 基类功能
- [ ] 添加 LLM 集成
- [ ] 添加工具调用能力
- [ ] 添加记忆系统
- [ ] 实现自主循环

## 许可证

ISC
