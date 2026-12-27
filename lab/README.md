[← 效率实验室](https://github.com/18176373155ljc)　/　星云 ERP

# 清空以后，还能自动填回来吗？

采购员小周开单，系统去查他的默认采购员。趁请求还在路上，小周先选了小林，又点了「清空」。等默认值「小周」回来，输入框已经空了。

**第一次打开的空白和主动清出来的空白，看起来完全一样。** 只读当前值，就分不清它们。

## 把问题交给 AI

我给出一条业务规则，让 AI 改变操作和请求的先后顺序，找出两种实现结果不同的最短过程。这个问题也可以换成其他表单字段。

> 新建采购单，有采购员角色就默认选自己，手动操作优先。有人提议，默认值返回时，字段还空着就填进去。
>
> 请找一个会覆盖用户意图的操作顺序。列出每一步的字段值、用户期望和实际结果。保留一个看似相近、结果却正确的例子作对照。把两种写法放进同一组测试，用可控的 Promise 决定响应时机。

## 一条判断，六个场景

两组都检查页面是否还停在原单。唯一的区别在于，前者看字段现在有没有值，后者看人有没有动过这一栏。

| 默认值返回前后发生的事 | 只看空值 | 合并版 |
| --- | --- | --- |
| 小周开单，没动过这一栏 | 小周 | 小周 |
| 开单人没有采购员角色 | 留空 | 留空 |
| 先选小林 | 小林 | 小林 |
| **先选小林，再清空** | **填回小周** | **留空** |
| 打开另一张新单，旧请求才返回 | 留空 | 留空 |
| 默认值查询失败，手动选小林 | 小林 | 小林 |

第 3 项挡住了覆盖已选值的问题。第 4 项只多一次点击，就能检验系统是否尊重了「清空」。

## 在本地跑一遍

下载 [purchaser.mjs](https://github.com/18176373155ljc/18176373155ljc/raw/main/lab/purchaser.mjs)，在文件所在目录用 Node.js 22 或更高版本运行。无需安装依赖。

```sh
node purchaser.mjs
```

脚本逐项输出预期和实际结果，最后一行是 `只看空值 5/6　记录操作 6/6`。想改一个条件试试看，可以从 [两段判断](./purchaser.mjs#L8-L19) 开始。

## 回到星云 ERP

- [Java 接口](https://github.com/ycggggoo/xingyun/blob/5d68aec1808d53dd48b2604e3bb0233a873c4603/xingyun-sc/src/main/java/com/lframework/xingyun/sc/controller/purchase/PurchaseOrderController.java#L74-L85)检查当前用户是否有采购员角色，决定是否返回本人。
- [选择器](https://github.com/ycggggoo/xingyun-front/blob/cb7104a9d10191ad3d7fbd55281406b514b4097f/src/components/DialogTable/src/DialogTable.vue#L318-L333)清空时发出 `update:value`。[表单](https://github.com/ycggggoo/xingyun-front/blob/cb7104a9d10191ad3d7fbd55281406b514b4097f/src/views/sc/purchase/order/add.vue#L31-L36)收到事件就记下 `purchaserTouched`。
- [默认值回调](https://github.com/ycggggoo/xingyun-front/blob/cb7104a9d10191ad3d7fbd55281406b514b4097f/src/views/sc/purchase/order/add.vue#L553-L564)确认仍是同一张单，并且人还没改过这一栏，才写入返回值。

脚本直接取出合并版回调里的判断，模拟表单事件和接口返回。六个结果对应这段回填逻辑，运行时不需要启动 Vue 或连接数据库。
