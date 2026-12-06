# Vue 共通读取器：JSON 配置说明

本说明介绍证券页面通用组件能从 JSON 读取哪些配置、各属性允许什么内容，以及当前 Vue 的实际处理方式。它不对应某一个证券种目。

新增证券时，程序根据 `typeCode` 读取 `frontend/src/config/securities/<typeCode>.json`。通常只需添加符合本说明的 JSON 和所需 SVG；若存在复杂的证券专属联动或计算，还需添加对应的行为 JS 文件。

## 1. 顶层结构

```json
{
  "schemaVersion": 2,
  "locale": "ja-JP",
  "typeCode": "种目代码",
  "typeLabelJa": "种目显示名称",
  "titleJa": "编辑页面标题",
  "form": {
    "tabs": [],
    "commonSections": []
  },
  "preview": {
    "coordinateUnit": "px",
    "width": 816,
    "height": 767,
    "layers": [],
    "fields": []
  },
  "print": {
    "widthMm": 216,
    "heightMm": 203,
    "marginMm": 0
  },
  "behavior": {}
}
```

| 属性 | 格式 / 允许值 | Vue 当前处理方式 |
|---|---|---|
| `schemaVersion` | 数字 | 保留配置版本信息；当前 Vue 不按版本切换解析逻辑，也不验证版本。 |
| `locale` | 字符串 | 当前不用于切换语言。 |
| `typeCode` | 字符串 | 用于选择对应证券 JSON。建议写字符串，即使种目代码全为数字。 |
| `typeLabelJa` | 字符串 | 显示在证券种目选择列表。 |
| `titleJa` | 字符串 | 显示在证券编辑页标题。 |
| `form` | 对象 | 配置左侧输入表单。 |
| `preview` | 对象 | 配置右侧票面预览。 |
| `print` | 对象 | 配置打印纸张尺寸及边距。宽高和边距会被读取和检查。 |
| `behavior` | 对象，可省略 | 将复杂行为映射到证券专属 JS 模块。 |

当前加载器要求 `form.tabs` 和 `preview.fields` 存在，并会检查打印尺寸、已引用的 SVG 资源及已配置的行为方法。它尚未对所有 JSON 属性执行完整 Schema 校验。

## 2. 左侧输入表单 `form`

### 2.1 Tab 和区块

结构如下：

```text
form
├─ tabs[]
│  ├─ id
│  ├─ labelJa
│  └─ sections[]
│     ├─ id
│     ├─ labelJa
│     └─ fields[]
└─ commonSections[]   可选
```

- `tabs[]`：每一项生成一个可自由切换的 tab，不要求按顺序完成。
- `sections[]`：生成 tab 内的区块。
- `commonSections[]`：所有 tab 共用的区块，显示在 tab 导航上方。为空或省略时不显示。
- `id`：各层的唯一识别码，建议不要重复。
- `labelJa`：页面显示文字。
- 数组顺序就是显示顺序。

### 2.2 当前支持的控件类型

| `type` | 显示的控件 | 数据值 | 说明 |
|---|---|---|---|
| `text` | 单行文本框 | 字符串 | 默认文本控件。 |
| `date` | 日期输入框 | 字符串 | 使用浏览器原生日期控件。 |
| `textarea` | 多行文本框 | 字符串 | 默认 2 行，可由 `rows` 指定行数。 |
| `select` | 下拉框 | 选中项的 `value` | 选项来自 `options`。 |
| `checkbox` | 复选框 | 布尔值 `true` / `false` | 初始值为 `false`。 |
| `button` | 按钮 | 不作为表单值保存 | 当前支持通过 `action` 打开 HTTP/HTTPS 网页。 |

未知 `type` 值当前会退回普通文本框，不会报告控件类型错误。`number`、`email`、单选组等目前没有专门控件支持。

### 2.3 字段属性

```json
{
  "id": "fieldId",
  "labelJa": "画面标签",
  "type": "text",
  "placeholderJa": "输入提示",
  "required": false,
  "options": [],
  "disabledWhen": {
    "fieldId": "anotherFieldId",
    "equals": true
  }
}
```

| 属性 | 允许内容 | 当前效果 |
|---|---|---|
| `id` | 唯一字符串 | 表单值的键，也是预览绑定时使用的字段 ID。 |
| `labelJa` | 字符串 | 字段标签。 |
| `type` | 上表中的类型 | 决定输入控件。 |
| `placeholderJa` | 字符串 | 文本框、文本域提示；日期框的提示显示取决于浏览器。 |
| `options` | `[{ "value": ..., "labelJa": ... }]` | 仅 `select` 使用。`value` 是存入表单的值，`labelJa` 是显示文字。 |
| `rows` | 正整数 | 仅 `textarea` 使用，默认 2。 |
| `disabledWhen` | `{ "fieldId": "字段ID", "equals": 值 }` | 当引用字段当前值与 `equals` 严格相等时禁用该字段。适用于 `true`、`false` 或字符串等简单比较。字段仍显示，只是变灰且不可编辑。 |
| `action` | 动作对象 | `button` 使用；目前支持 `{ "type": "openPage", "url": "https://..." }`。 |
| `required` | `true` / `false` | 当前不显示必填标记，也不执行必填校验。 |
| `defaultValue` | 字符串、数字或布尔值 | 当前不读取。初始值固定为复选框 `false`、其他字段空字符串。 |
| `visible`、`display` | `true` / `false` | 左侧表单当前不读取，不能据此隐藏字段。 |
| 其他属性 | 自定义 | 只有 Vue 代码显式读取的属性才有效；未支持属性会被忽略。 |

当前 `disabledWhen` 只支持一个字段的一次相等比较，不支持多条件组合，也不控制显示或隐藏。

## 3. 右侧票面预览 `preview`

### 3.1 画布

| 属性 | 格式 | Vue 当前处理方式 |
|---|---|---|
| `width` | 正数，像素 | 画布宽度，并用于计算预览缩放比例。 |
| `height` | 正数，像素 | 画布高度，并用于计算预览缩放比例。 |
| `coordinateUnit` | 字符串，如 `px` | 当前仅作为说明，坐标不会根据此值转换，实际按 px 使用。 |
| `layers` | 图层数组，可为空 | 依数组顺序叠放图像；资源文件必须存在。 |
| `fields` | 预览字段数组 | 描述票面动态文字的绑定、位置和样式。 |

### 3.2 图层 `preview.layers[]`

常用格式：

```json
{
  "type": "svg",
  "role": "stationery",
  "src": "/policy-stationery/example.svg",
  "print": true
}
```

- `type`：目前支持 `svg`。其他类型会显示不支持提示。
- `role`：常用 `stationery`（通用台纸）、`layout`（证券固定内容和线）、`background`（背景）。它也用于决定图层叠放层级。
- `src`：以 `/policy-` 开头时，Vue 会到前端 `assets` 对应目录寻找资源；缺少资源会报错。
- `print`：设为 `false` 时该图层打印隐藏；其他情况正常打印。

图层数组应按底层到上层排列，动态字段文字总是在 SVG 图层上方。

### 3.3 票面字段 `preview.fields[]`

直接显示表单字段：

```json
{
  "binding": { "kind": "field", "fieldId": "policyNo" },
  "x": 100,
  "y": 50,
  "width": 160,
  "fontSize": 11,
  "fontWeight": "normal",
  "whiteSpace": "normal",
  "overflow": "hidden",
  "visible": true
}
```

| 属性 | 格式 / 可用值 | 当前效果 |
|---|---|---|
| `binding.kind` | `field` 或 `computed` | 选择直接绑定字段，或调用证券行为 JS 计算文字。 |
| `binding.fieldId` | 字段 ID | `kind: field` 时，读取对应表单值。 |
| `binding.ruleId` | 字符串 ID | `kind: computed` 时，作为 `behavior.computed` 的查找键。 |
| `binding.sourceFieldIds` | 字段 ID 数组，可选 | 用于判断该预览项目是否由已更改字段影响。 |
| `x`、`y` | 数字，px | 票面左上坐标。 |
| `width` | 数字，px | 票面文字区域宽度。 |
| `height` | 数字，px，可选 | 文字区域高度；不填则由内容决定。 |
| `fontSize` | 数字，px | 字号。 |
| `fontWeight` | 通常为 `normal`、`bold` | 字重。 |
| `whiteSpace` | CSS 值，如 `normal`、`pre-wrap` | 空格和换行处理方式。 |
| `overflow` | CSS 值，如 `hidden`、`visible` | 内容超出区域时的处理方式。 |
| `visible` | `true` / `false` | 控制右侧预览项显示或隐藏。未设为 true 时会隐藏。 |

直接绑定的布尔值会输出为空字符串，不会显示 `true` 或 `false`。计算型预览的具体文字由证券行为 JS 处理。

## 4. 打印配置 `print`

```json
{
  "widthMm": 216,
  "heightMm": 203,
  "marginMm": 0
}
```

- `widthMm`、`heightMm`：必须是大于 0 的毫米数。
- `marginMm`：可写一个非负数字表示四边相同，也可写对象分别指定 `top`、`right`、`bottom`、`left`。
- Vue 会读取这些设置来生成打印 CSS。尺寸或余白不合法时会显示配置错误。

## 5. 复杂行为 `behavior`

复杂的证券专属联动和计算可以放在一个 JS 模块里，由 JSON 指定模块名和方法映射：

```json
{
  "behavior": {
    "module": "typeCode",
    "onFieldChange": {
      "sourceFieldId": "handlerName"
    },
    "computed": {
      "previewRuleId": "computeName"
    }
  }
}
```

- `module`：加载 `frontend/src/behaviors/securities/<module>.js`。
- `onFieldChange`：字段改变时调用对应 JS 方法，可返回要更新的表单字段和值。
- `computed`：预览的 `binding.ruleId` 对应计算方法；方法接收表单数据和预览项目。
- Vue 会检查配置的方法在指定模块中是否存在。
- 若没有专属行为，普通表单与直接字段预览不需要配置 `behavior`。

这种方式保持 Vue 共通组件不放证券专属逻辑，但复杂证券需要 JSON 和对应 JS 模块。

## 6. 当前功能状态

| 功能 | 当前状态 |
|---|---|
| 按种目代码加载 JSON | 已实现。 |
| 由 JSON 生成 tab、区块和常用输入控件 | 已实现。 |
| tab 可自由切换 | 已实现。 |
| 基于单一字段值禁用输入项目 | 已实现；不会隐藏项目。 |
| 必填提示和必填校验 | 未实现；`required` 暂无效果。 |
| JSON 指定默认值 | 未实现；`defaultValue` 暂无效果。 |
| JSON 隐藏左侧表单字段 | 未实现；表单字段的 `visible` / `display` 暂无效果。 |
| SVG 图层、票面字段绑定、位置、样式和右侧显隐 | 已实现。 |
| JSON 指定打印尺寸和余白 | 已实现。 |
| 复杂证券联动或计算 | 有扩展接口；需行为 JS 实现具体逻辑。 |
| 全面校验 JSON 的每个属性 | 部分实现；检查主要结构、资源、打印参数和行为方法。 |

## 7. 新增证券时需要准备什么

1. `frontend/src/config/securities/<种目代码>.json`。
2. 通用台纸和该证券 layout 等 SVG 资源，并在 JSON 图层中引用。
3. 若只使用当前支持的普通控件、简单禁用条件和直接字段预览，一般不需要新增 Vue 代码。
4. 若有复杂专属联动或计算，再添加 `frontend/src/behaviors/securities/<种目代码>.js` 并在 JSON 中配置方法名。
