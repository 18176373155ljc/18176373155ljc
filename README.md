<img src="./assets/efficiency-lab.svg" width="100%" alt="效率实验室 · AI × ERP · 让人少填一次">

### <img src="./assets/octicons/workflow-24.svg" width="21" height="21" align="absmiddle" alt=""> 星云 ERP · 人比接口快怎么办？

我让采购单自动填上采购员本人，再让 AI 找反例。两种写法跑了 6 个测试，只差一项。

**第 4 项**里，小周先选小林，再点「清空」。这时系统才返回默认值「小周」。

<img src="./assets/purchaser.svg" width="100%" alt="只看空值会填回小周，通过 5 项。记录手动操作后保留空白，6 项全过。">

**手动清空，也是一次选择。** 我用 [`purchaserTouched`](https://github.com/ycggggoo/xingyun-front/blob/cb7104a9d10191ad3d7fbd55281406b514b4097f/src/views/sc/purchase/order/add.vue#L553-L564) 记住这次操作。

<img src="./assets/octicons/git-merge-24.svg" width="17" height="17" align="absmiddle" alt=""> **[复现实验](./lab/README.md)**　已合并 PR　[Vue #1](https://github.com/ycggggoo/xingyun-front/pull/1) · [Java #2](https://github.com/ycggggoo/xingyun/pull/2)

---

<img src="./assets/octicons/terminal-24.svg" width="19" height="19" align="absmiddle" alt=""> [终端回合制游戏](https://github.com/18176373155ljc/text-fighting-game) · [防御力 +8](https://github.com/18176373155ljc/text-fighting-game/blob/60c3f838d26e0747697435d5c0cb1cf4306ec8e1/src/main/java/com/ljc/textgame/service/BattleService.java)　`Java 21`
