<img src="./assets/efficiency-lab.svg" width="100%" alt="效率实验室 · AI × ERP · 让人少填一次">

### <img src="./assets/octicons/workflow-24.svg" width="21" height="21" align="absmiddle" alt=""> 刚清空的名字，怎么又回来了？

我给 **星云 ERP** 写了采购员自动回填。复盘时，我请 AI 给「空着就填」找个反例。

AI 在「小周选了小林」后加了一步<strong>「再清空」</strong>。这时接口才返回默认值「小周」。

我把它放进第 4 个测试。两种写法跑完 6 个场景，只有这一项结果不同。

<p>
<a href="./lab/README.md">
  <picture>
    <source media="(max-width: 767px)" srcset="./assets/purchaser-mobile.svg">
    <img src="./assets/purchaser.svg" width="100%" alt="同一组 6 个测试，只看空值会填回小周，通过 5 项。记录手动操作后保留空白，6 项全过。">
  </picture>
</a>
</p>

**手动清空，也是一次选择。**　[复现 6 个测试 →](./lab/README.md)

### <img src="./assets/octicons/git-merge-24.svg" width="20" height="20" align="absmiddle" alt=""> 我的两个 PR · 已合入 Fork

[Vue #1 · 表单回填](https://github.com/ycggggoo/xingyun-front/pull/1)　用 `purchaserTouched` 区分「没填过」和「主动清空」。

[Java #2 · 默认人选](https://github.com/ycggggoo/xingyun/pull/2)　开单人有采购员角色，接口才返回本人。

---

<img src="./assets/octicons/terminal-24.svg" width="19" height="19" align="absmiddle" alt=""> 偶尔写 [终端游戏](https://github.com/18176373155ljc/text-fighting-game)。这回合我选 [防御 +8](https://github.com/18176373155ljc/text-fighting-game/blob/60c3f838d26e0747697435d5c0cb1cf4306ec8e1/src/main/java/com/ljc/textgame/service/BattleService.java)。
