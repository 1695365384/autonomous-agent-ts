import { Agent } from '@mariozechner/pi-agent-core'
import { complete } from '@mariozechner/pi-ai'

/**
 * 最简单的 Agent 示例
 */
async function main() {
  console.log('🤖 Autonomous Agent MVP\n')

  // 创建 Agent 实例
  const agent = new Agent({
    name: 'SimpleAgent',
    model: 'claude-3-5-sonnet-20241022',
  })

  console.log('✓ Agent created:', agent)
  console.log('\n_pi-mono framework is working!_')
}

main().catch(console.error)
