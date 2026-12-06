# 86号证券 JSON 与 Vue 解析说明

这份资料说明当前运行中的 86 号 JSON 有哪些配置、每类配置能写什么值，以及 Vue 读到后会产生什么效果。用于判断现有功能，不是程序配置文件。

## 1. 页面如何找到 JSON

前端根据证券种目代码读取 `frontend/src/config/securities/<种目代码>.json`。当前种目代码为 `86`，因此读取 `86.json`。台纸、layout 等 SVG 资源单独存放，由 JSON 的 `src` 路径引用。

## 2. JSON 顶层项目

| 项目 | 当前值或内容 | Vue 的用途 |
|---|---|---|
| `schemaVersion` | 2 | 当前不按版本切换解析规则。 |
| `locale` | ja-JP | 当前未用于语言切换。 |
| `typeCode` | 86 | 对应证券种目代码，用于选择 JSON。 |
| `typeLabelJa` | 費用・利益 | 前端证券种目选项的显示文字。 |
| `titleJa` | 費用・利益証券 | 编辑页标题。 |
| `form` | tabs、commonSections | 生成左侧输入区域。 |
| `preview` | 画布、图层、票面字段 | 生成右侧票面预览。 |
| `print` | {"widthMm": 216, "heightMm": 203, "marginMm": {"top": 0, "right": 0, "bottom": 0, "left": 0}} | 控制打印纸张尺寸和余白。 |
| `behavior` | 模块、方法映射 | 需要复杂计算或联动时调用该证券的行为 JS。 |

## 3. 左侧表单 form

### 分组结构

`form.tabs[]` 中每一项生成一个可自由切换的 tab。每个 tab 有 `id`、`labelJa`、`sections[]`；每个区块有 `id`、`labelJa`、`fields[]`。数组顺序就是页面显示顺序。

`form.commonSections[]` 是所有 tab 共用的区块，当前 Vue 将它显示在 tab 导航上方。数组为空或省略时，不显示共通区块。

当前配置有 5 个 tab：基本情報、契約者・被保険者、保険内容・期間、保険料・払込・特約、事務情報・備考。

### 字段属性

| 属性 | 可写值 | Vue 当前效果 |
|---|---|---|
| `id` | 唯一字符串 | 作为表单数据键；应唯一。 |
| `labelJa` | 字符串 | 字段标签。 |
| `type` | text / date / textarea / select / checkbox / button | 选择对应控件；未知值按普通文本框处理。 |
| `placeholderJa` | 字符串 | 文本框和文本域的提示文字；日期框受浏览器支持影响。 |
| `options` | 数组，每项含 value、labelJa | 供 select 下拉框使用。 |
| `rows` | 正整数 | textarea 行数；默认 2。 |
| `disabledWhen` | { fieldId, equals } | 当引用字段的值严格相等时禁用本字段；字段仍显示。 |
| `action` | 按钮动作对象 | button 使用；当前支持 openPage，URL 必须为 HTTP/HTTPS。 |
| `required` | true / false | 目前不显示必填标记，也不校验。 |
| `defaultValue` | 字符串 / 数字 / 布尔值 | 目前忽略；初始值由 Vue 固定设定。 |
| `visible / display` | true / false | 左侧表单目前不读取，不能据此隐藏字段。 |
| `其他属性` | 不限 | 只有 Vue 明确读取的属性才会产生效果。 |

初始值目前固定为：复选框 `false`，其他非按钮字段为空字符串。`disabledWhen` 是单字段条件，不需要专属 JS；它只禁用字段，不隐藏字段。

### 当前 86 号字段及选项

#### 基本情報

**証券番号・申込日**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `policyNo` | 証券番号 | `text` | 自由输入 |
| `seriNo` | 整理番号 | `text` | 自由输入 |
| `contractDateEra` | 契約日 | `date` | 自由输入 |

#### 契約者・被保険者

**契約者情報**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `zipCode` | 郵便番号 | `text` | 自由输入 |
| `contractorAddress` | 住所 | `textarea` | 自由输入 |
| `contractorName` | 氏名 | `textarea` | 自由输入 |

**被保険者情報**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `insuredPersonName` | 被保険者氏名 | `textarea` | 自由输入 |
| `insuredPersonAttachmentFlg` | 被保険者付属別紙 | `checkbox` | 自由输入 |

#### 保険内容・期間

**契約種類**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `insurancesyurui` | 契約種類 | `select` | 興行中止保険、違約金保険、天候保険、ユーザーサービス費用保険、医療事故調査費用保険 |

**保険期間**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `insurancePeriodStartYear` | 始期日 | `date` | 自由输入 |
| `insurancePeriodStartAmPm` | 始期・午前午後 | `select` | 午後、午前 |
| `insurancePeriodStartTime` | 始期・時間 | `text` | 自由输入 |
| `insurancePeriodEndYear` | 終期日 | `date` | 自由输入 |
| `insurancePeriodEndAmPm` | 終期・午前午後 | `select` | 午後、午前 |
| `insurancePeriodEndTime` | 終期・時間 | `text` | 自由输入 |
| `insurancePeriodYears` | 保険期間 | `text` | 自由输入 |

**保険の目的・補償**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `purposeAttachmentYesFlg` | 目的・付属別紙あり | `checkbox` | 自由输入 |
| `insurancePurpose` | 保険の目的 | `textarea` | 自由输入 |
| `insuredAmountPerAccident` | 1事故保険金額 | `text` | 禁用条件：purposeAttachmentYesFlg = false |
| `insuredAmountInPeriod` | 期間中保険金額 | `text` | 禁用条件：purposeAttachmentYesFlg = false |
| `deductiblePerAccident` | 1事故免責金額 | `text` | 禁用条件：purposeAttachmentYesFlg = false |
| `coveredRisks` | 担保する危険・事故 | `text` | 禁用条件：purposeAttachmentYesFlg = false |
| `coveredDamages` | 担保する損害 | `text` | 禁用条件：purposeAttachmentYesFlg = false |
| `coveredItem1` | 担保項目１ | `select` | 死亡・後遺傷害；禁用条件：purposeAttachmentYesFlg = true |
| `coveredItem1Amount` | 担保1・保険金額 | `text` | 禁用条件：purposeAttachmentYesFlg = true |
| `coveredItem1Deductible` | 担保1・免責金額 | `text` | 禁用条件：purposeAttachmentYesFlg = true |
| `coveredItem2` | 担保項目２ | `select` | 死亡・後遺傷害；禁用条件：purposeAttachmentYesFlg = true |
| `coveredItem2Amount` | 担保2・保険金額 | `text` | 禁用条件：purposeAttachmentYesFlg = true |
| `coveredItem2Deductible` | 担保2・免責金額 | `text` | 禁用条件：purposeAttachmentYesFlg = true |
| `insuredAmountManual` | 保険金額・手入力 | `text` | 禁用条件：purposeAttachmentYesFlg = true |

#### 保険料・払込・特約

**保険料**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `premiumType` | 保険料区分 | `select` | 自由输入 |
| `totalPremium` | 合計保険料 | `text` | 自由输入 |
| `annualPremium` | 年額保険料 | `text` | 自由输入 |
| `firstPremium` | 初回保険料 | `text` | 自由输入 |
| `subsequentPremium` | 2回目以降保険料 | `text` | 自由输入 |

**払込方法・期日**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `paymentMethodWs` | 払込方法 | `text` | 自由输入 |
| `paymentDueDateSubsequent` | 2回目以降払込期日 | `text` | 自由输入 |
| `groupInst1Year` | 団体分割第1回期日 | `date` | 自由输入 |
| `groupInst2Year` | 団体分割第2回期日 | `date` | 自由输入 |
| `lumpSumGraceYear` | 一時払猶予期日 | `date` | 自由输入 |

**特約条項**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `installmentLargeFlg` | 大口分割 | `checkbox` | 自由输入 |
| `installmentGeneralFlg` | 一般分割 | `checkbox` | 自由输入 |
| `directDebitFirstFlg` | 初回口振 | `checkbox` | 自由输入 |
| `creditCardPayFlg` | クレジット払 | `checkbox` | 自由输入 |
| `coinsuranceFlg` | 共同保険 | `checkbox` | 自由输入 |
| `eventCancellationClause` | 興行中止保険特約 | `select` | 興行中止保険特約条項、コウギョウチュウシホケントクヤクジョウコウ |
| `clausePrint` | 特約条項印刷用 | `textarea` | 自由输入 |

#### 事務情報・備考

**営業店・代理店**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `branchCode` | 営業店コード | `text` | 自由输入 |
| `branchName` | 営業店名 | `text` | 自由输入 |
| `branchTel` | 営業店TEL | `text` | 自由输入 |
| `branchOldFlg` | 旧営業店 | `checkbox` | 自由输入 |
| `agencyCode` | 代理店コード | `text` | 自由输入 |
| `agencySubCode` | 代理店サブコード | `text` | 自由输入 |
| `agencyName` | 代理店名 | `text` | 自由输入 |
| `agencyTel` | 代理店ＴＥＬ | `text` | 自由输入 |

**営業所・社員情報**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `officeName` | 営業所名 | `text` | 自由输入 |
| `officeCode` | 営業所コード | `text` | 自由输入 |
| `employeeName` | 社員名 | `text` | 自由输入 |
| `employeeCode` | 社員コード | `text` | 自由输入 |

**備考・自由記入**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `remarksManual` | 備考手入力 | `textarea` | 自由输入 |
| `freeField` | フリー欄 | `text` | 自由输入 |
| `freeComment` | フリー欄 | `text` | 自由输入 |

**証券作成日**

| 字段 ID | 画面标签 | 控件 | 下拉选项 / 条件 |
|---|---|---|---|
| `changeCreateDateYear` | 変更作成日 | `date` | 自由输入 |

`commonSections` 当前为空，没有始终显示在所有 tab 上方的共通字段。

## 4. 右侧票面预览 preview

| 项目 | 当前值 | Vue 当前效果 |
|---|---|---|
| `width` / `height` | 816 × 767 | 画布尺寸及预览缩放依据。 |
| `coordinateUnit` | `px` | 当前是说明值；坐标直接按 px 使用，不做单位换算。 |
| `layers[]` | 2 个 | 按顺序叠放 SVG 图层；缺少所引用 SVG 会报错。 |
| `fields[]` | 57 个 | 每项描述一个票面文字位置。 |

预览字段常用属性：`binding.kind`、`fieldId` 或 `ruleId`、`x`、`y`、`width`、可选 `height`、`fontSize`、`fontWeight`、`whiteSpace`、`overflow`、`visible`。`kind: "field"` 绑定左侧字段；`kind: "computed"` 调用证券行为 JS。右侧 `visible` 有效；布尔字段直接绑定会显示为空白，不输出 true/false。

图层属性：`type`（当前用 `svg`）、`role`（如 `stationery` 台纸、`layout` 固定版式）、`src`（资源路径）、`print`（设为 false 时打印隐藏该层）。

## 5. 打印配置 print

当前纸张：**216 × 203 mm**；边距配置：`{"top": 0, "right": 0, "bottom": 0, "left": 0}`。边距可写一个数字表示四边相同，也可分别指定 `top`、`right`、`bottom`、`left`。Vue 检查宽高必须为正数，边距不能为负数。

## 6. 证券专属行为 behavior

`behavior.module` 当前为 `86`，对应 `frontend/src/behaviors/securities/86.js`。JSON 指定调用关系，实际计算逻辑写在行为 JS 文件中。

### 输入变化处理 onFieldChange

| 字段 ID | 方法 | 当前效果 |
|---|---|---|
| `purposeAttachmentYesFlg` | `onPurposeAttachmentChange` | 勾选别纸后将关联项目设为「別紙のとおり」。 |
| `installmentLargeFlg` | `composeClausePrint` | 根据特约选择组合印刷文字。 |
| `installmentGeneralFlg` | `composeClausePrint` | 根据特约选择组合印刷文字。 |
| `directDebitFirstFlg` | `composeClausePrint` | 根据特约选择组合印刷文字。 |
| `creditCardPayFlg` | `composeClausePrint` | 根据特约选择组合印刷文字。 |
| `coinsuranceFlg` | `composeClausePrint` | 根据特约选择组合印刷文字。 |
| `eventCancellationClause` | `composeClausePrint` | 根据特约选择组合印刷文字。 |

### 计算预览 computed

| 规则 ID | 方法 | 当前效果 |
|---|---|---|
| `formattedPurposeText` | `formatPurposeText` | 组合保险目的、金额、免赔额和补偿文字。 |
| `insuredPersonDisplay` | `formatInsuredPersonDisplay` | 根据复选框显示被保险人姓名或别纸提示。 |

## 7. 现有功能一览

| 功能 | 状态 |
|---|---|
| 按种目代码加载 JSON | 已实现 |
| 由 JSON 生成 tab、区块和常见控件 | 已实现 |
| 自由切换 tab | 已实现 |
| 按单一条件禁用输入项 | 已实现；不隐藏字段 |
| 必填提示及校验 | 未实现；required 无效果 |
| JSON 默认值 | 未实现；defaultValue 无效果 |
| 左侧字段按 JSON 隐藏 / 显示 | 未实现；visible / display 无效果 |
| 票面图层、位置、样式和右侧可见状态 | 已实现 |
| 按 JSON 设置打印尺寸和边距 | 已实现 |
| 复杂联动和计算文字 | 有扩展接口；需要证券专属 JS |
| 完整 JSON 结构校验 | 部分实现；检查主要配置、资源和行为方法 |

**新增证券时：**普通表单与票面布局可主要通过 JSON 和 SVG 配置；如有复杂联动或计算，还需添加对应的证券行为 JS 文件。
