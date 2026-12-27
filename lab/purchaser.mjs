// 采购员默认值实验。运行 node lab/purchaser.mjs 即可，无需安装依赖。
import assert from 'node:assert/strict';

// 星云 ERP，前端 PR #1，add.vue 第 558–560 行。仅提取为独立函数。
// https://github.com/ycggggoo/xingyun-front/blob/cb7104a9d10191ad3d7fbd55281406b514b4097f/src/views/sc/purchase/order/add.vue#L553-L564
// Apache-2.0，见同目录 LICENSE。
function respectEdits(formData, purchaserId) {
  if (this.formData === formData && !this.purchaserTouched) {
    formData.purchaserId = purchaserId || '';
  }
}

// 对照组。保留同一张单的检查，只改一个条件。
function fillEmpty(formData, purchaserId) {
  if (this.formData === formData && !formData.purchaserId) {
    formData.purchaserId = purchaserId || '';
  }
}

const me = '小周';
const colleague = '小林';
const cases = [
  { name: '本人是采购员', reply: me, expected: me },
  { name: '本人没有采购员角色', reply: '', expected: '' },
  { name: '先选同事', reply: me, edits: [colleague], expected: colleague },
  { name: '先选同事，再清空', reply: me, edits: [colleague, undefined], expected: '' },
  { name: '切到另一张新单', reply: me, reopen: true, expected: '' },
  { name: '请求失败后手选', failed: true, after: colleague, expected: colleague },
];

async function replay(apply, scenario) {
  const original = { purchaserId: '' };
  const page = { formData: original, purchaserTouched: false };
  // 对应 v-model 和 @update:value，清空时选择器发出 undefined。
  function edit(value) {
    page.formData.purchaserId = value;
    page.purchaserTouched = true;
  }

  // 控制 Promise 的返回顺序，不靠延时猜测谁更快。
  const { promise, resolve, reject } = Promise.withResolvers();
  const pending = promise.then(
    id => apply.call(page, original, id),
    () => {}, // 默认值请求失败时，保留手动选择入口。
  );
  for (const value of scenario.edits ?? []) edit(value);
  if (scenario.reopen) page.formData = { purchaserId: '' };
  if (scenario.failed) reject(new Error('请求失败'));
  else resolve(scenario.reply);
  await pending;
  if (scenario.after) edit(scenario.after);

  if (scenario.reopen) assert.equal(original.purchaserId, '', '旧单被迟到的响应写入');
  return page.formData.purchaserId ?? '';
}

const misses = [[], []];
const show = value => value || '留空';
for (const scenario of cases) {
  const results = await Promise.all([fillEmpty, respectEdits].map(fn => replay(fn, scenario)));
  const report = results.map((value, i) => {
    const ok = value === scenario.expected;
    if (!ok) misses[i].push(scenario.name);
    return (ok ? '✓ ' : '✗ ') + show(value);
  });
  console.log(`${scenario.name}　预期 ${show(scenario.expected)}　只看空值 ${report[0]}　记录操作 ${report[1]}`);
}
const [control, merged] = misses.map(list => `${cases.length - list.length}/${cases.length}`);
console.log(`\n只看空值 ${control}　记录操作 ${merged}`);
assert.deepEqual(misses[0], ['先选同事，再清空'], '对照组未按预期复现覆盖问题');
assert.deepEqual(misses[1], [], '合并版未通过全部场景');
