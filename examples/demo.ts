/**
 * Autonomous Agent Demo
 * 
 * 演示 Agent 的基本功能：记忆系统和自我评估
 */

import { AutonomousAgent } from '../src/agent/AutonomousAgent';

async function main() {
  console.log('🤖 Autonomous Agent Demo\n');
  console.log('='.repeat(50));

  // 1. 创建 Agent
  console.log('\n📦 Step 1: 创建 Agent');
  const agent = new AutonomousAgent({ name: 'DemoAgent' });
  console.log(`   ✓ Agent 创建成功: ${agent.name}`);

  // 2. 演示记忆系统
  console.log('\n🧠 Step 2: 演示记忆系统');
  
  // 存储信息
  agent.memory.remember('project', 'autonomous-agent-ts');
  agent.memory.remember('framework', 'pi-mono');
  agent.memory.remember('language', 'TypeScript');
  console.log('   ✓ 存储了 3 条记忆');

  // 检索信息
  const project = agent.memory.recall('project');
  const framework = agent.memory.recall('framework');
  console.log(`   ✓ 检索记忆:`);
  console.log(`     - project: ${project}`);
  console.log(`     - framework: ${framework}`);

  // 检查记忆数量
  const memoryCount = agent.memory.size();
  console.log(`   ✓ 当前记忆数量: ${memoryCount}`);

  // 3. 演示自我评估
  console.log('\n📊 Step 3: 自我评估');
  const evaluation = await agent.evaluate();
  console.log(`   ✓ 评估结果:`);
  console.log(`     - 成功: ${evaluation.success}`);
  console.log(`     - 置信度: ${evaluation.confidence.toFixed(2)}`);
  console.log(`     - 反馈: ${evaluation.feedback}`);

  // 4. 添加更多记忆，观察置信度变化
  console.log('\n📈 Step 4: 添加更多记忆，观察置信度变化');
  
  for (let i = 1; i <= 5; i++) {
    agent.memory.remember(`task_${i}`, `Task ${i} completed`);
  }
  
  const evaluation2 = await agent.evaluate();
  console.log(`   ✓ 添加 5 条记忆后的评估:`);
  console.log(`     - 置信度: ${evaluation2.confidence.toFixed(2)}`);
  console.log(`     - 反馈: ${evaluation2.feedback}`);
  console.log(`     - 置信度提升: +${(evaluation2.confidence - evaluation.confidence).toFixed(2)}`);

  // 5. 演示记忆删除
  console.log('\n🗑️  Step 5: 演示记忆删除');
  agent.memory.forget('task_1');
  console.log(`   ✓ 删除 task_1 后的记忆数量: ${agent.memory.size()}`);

  // 6. 总结
  console.log('\n' + '='.repeat(50));
  console.log('✅ Demo 完成！\n');
  console.log('主要功能演示:');
  console.log('  ✓ Agent 创建和初始化');
  console.log('  ✓ 记忆系统（存储、检索、删除）');
  console.log('  ✓ 自我评估（基于记忆数量计算置信度）');
  console.log('  ✓ 动态性能跟踪\n');
}

main().catch(console.error);
