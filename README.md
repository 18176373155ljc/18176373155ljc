<img src="./assets/efficiency-lab.svg" width="100%" alt="效率实验室 · AI × ERP · 让人少填一次">

### <img src="./assets/octicons/workflow-24.svg" width="21" height="21" align="absmiddle" alt=""> 刚清空的名字，怎么又回来了？

我给 **星云 ERP** 加了采购员自动回填，用 AI 找反例。6 个测试里，两种写法只差一项。

**第 4 项**里，小周开单，先选小林，再点「清空」。这时接口才返回默认值「小周」。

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

[Vue #1](https://github.com/ycggggoo/xingyun-front/pull/1)　用 [`purchaserTouched`](https://github.com/ycggggoo/xingyun-front/blob/cb7104a9d10191ad3d7fbd55281406b514b4097f/src/views/sc/purchase/order/add.vue#L553-L564) 区分「没填过」和「主动清空」。

[Java #2](https://github.com/ycggggoo/xingyun/pull/2)　[检查采购员角色](https://github.com/ycggggoo/xingyun/blob/5d68aec1808d53dd48b2604e3bb0233a873c4603/xingyun-sc/src/main/java/com/lframework/xingyun/sc/controller/purchase/PurchaseOrderController.java#L74-L85)，符合条件才自动填入开单人。

---

<img src="./assets/octicons/terminal-24.svg" width="19" height="19" align="absmiddle" alt=""> 偶尔写 [终端游戏](https://github.com/18176373155ljc/text-fighting-game)。这回合我选 [防御 +8](https://github.com/18176373155ljc/text-fighting-game/blob/60c3f838d26e0747697435d5c0cb1cf4306ec8e1/src/main/java/com/ljc/textgame/service/BattleService.java)。
