# myQuery-ui

基于 [myQuery](https://github.com/listen80/myQuery) 的 DOM UI 组件库，组件以 `$.fn.<name>` 插件形式挂载。

## 预览

<https://listen80.github.io/myQuery-ui/>

## 引入顺序

示例页先加载 myQuery 核心库，再加载本库的 JS 与 CSS：

```html
<link rel="stylesheet" href="dist/myQueryUI.css" />
<script src="https://listen80.github.io/myQuery/dist/myQuery.js"></script>
<script src="dist/myQueryUI.js"></script>
```

## 已实现组件

| 组件 | 插件方法 | 说明 |
| --- | --- | --- |
| 按钮 | `$.fn.button(options)` | 支持默认 / 主要 / 危险类型、小 / 中 / 大尺寸、点击回调 |
| 多选框组 | `$.fn.checkboxGroup(options)` | 多选，`onChange(values)` 返回已选值数组 |
| 单选框组 | `$.fn.radioGroup(options)` | 单选，`onChange(value)` 返回当前选中值 |
| 表单 | `$.fn.myForm(options)` | 按字段配置生成输入框 / 文本域，提交时收集取值回调 |
| 表格 | `$.fn.table(options)` | 按 `columns` / `data` 渲染表格 |
| 自动完成 | `$.fn.autocomplete(options)` | 输入过滤数据源，点击选择项后回调 |

## 用法示例

### 按钮

```js
$("#btn").button({ text: "主要按钮", type: "primary", onClick: function () {} });
```

### 多选框组

```js
$("#fruits").checkboxGroup({
  name: "fruit",
  options: [{ label: "苹果", value: "apple" }, { label: "香蕉", value: "banana" }],
  onChange: function (values) { console.log(values); }
});
```

### 单选框组

```js
$("#size").radioGroup({
  name: "size",
  options: [{ label: "小", value: "sm" }, { label: "中", value: "md" }],
  onChange: function (value) { console.log(value); }
});
```

### 表单

```js
$("#signup").myForm({
  submitText: "注册",
  fields: [
    { label: "昵称", name: "nickname", placeholder: "请输入昵称" },
    { label: "简介", name: "bio", type: "textarea" }
  ],
  onSubmit: function (values) { console.log(values); }
});
```

### 表格

```js
$("#users").table({
  columns: [{ key: "name", title: "姓名" }, { key: "city", title: "城市" }],
  data: [{ name: "张三", city: "长沙" }]
});
```

### 自动完成

```js
$("#input").autocomplete({
  source: ["Apple", "Banana", "Cherry"],
  select: function (event, ui) { console.log(ui.item.value); }
});
```

## 示例

* [button 按钮](examples/button.html)
* [checkbox-group 多选框组](examples/checkbox-group.html)
* [radio-group 单选框组](examples/radio-group.html)
* [form 表单](examples/form.html)
* [table 表格](examples/table.html)
* [autocomplete 自动完成](examples/autocomplete.html)

## 本地构建

```bash
yarn install
yarn build    # 产物输出到 dist/（myQueryUI.js / myQueryUI.css）
yarn start    # 开发模式监听打包
```

## 目录

```
src/
  index.js            入口：注册各 UI 组件
  button/             按钮
  checkbox-group/     多选框组
  radio-group/        单选框组
  form/               表单
  table/              表格
  autocomplete/       自动完成
examples/             示例页面
dist/                 构建产物
```
