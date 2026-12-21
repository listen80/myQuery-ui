# myQuery-ui

基于 [myQuery](https://github.com/listen80/myQuery) 的 DOM UI 组件库。

## 示例

* [autocomplete 自动完成](examples/autocomplete.html)

> 运行示例需要先加载 myQuery 核心库（示例页已通过 `https://listen80.github.io/myQuery/dist/myQuery.js` 引入），再加载本库的 `dist/myQueryUI.js` 与 `dist/myQueryUI.css`。

## 已实现组件

| 组件 | 说明 |
| --- | --- |
| `autocomplete` | 输入框自动完成：按输入词过滤数据源，点击选择项后回调 |

## 本地构建

```bash
npm install
npm run build    # 产物输出到 dist/
npm start        # 开发模式监听打包
```

## 目录

```
src/
  index.js            入口：注册各 UI 组件
  autocomplete/       自动完成组件（index.js + index.css）
examples/             示例页面
dist/                 构建产物（myQueryUI.js / myQueryUI.css）
```
