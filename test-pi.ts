// 验证 pi-mono 能否正常导入
import * as piAi from '@mariozechner/pi-ai';
import * as piAgent from '@mariozechner/pi-agent-core';

console.log('pi-ai exports:', Object.keys(piAi).slice(0, 10));
console.log('pi-agent-core exports:', Object.keys(piAgent).slice(0, 10));
console.log('\n✅ pi-mono imports work!');
