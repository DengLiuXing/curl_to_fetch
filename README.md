# curl 转 fetch 工具

使用 **Vue 3 + Vite** 重构的 curl 转 fetch 在线工具。所有请求均在浏览器本地执行，不会经过任何第三方服务器。

## 技术栈

- **Vue 3**（Composition API）
- **Vite**（构建工具）
- **Vitest**（单元测试）

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 运行单元测试
npm test
```

## 功能

- 粘贴 curl 命令，实时生成对应的 fetch 代码
- 支持 `-X`、`-H`、`-d`/`--data`/`--data-raw`/`--data-binary`、`-F`、`--form`、`-u`、`-b`、`-A`、`-e`、`--compressed` 等常见参数
- 自定义 Header：可添加、删除、启用/禁用
- 本地文件上传：选择文件后插入 `@文件名` 作为 body
- 一键复制生成的 fetch 代码
- 页面内直接执行 fetch，查看响应体与响应头
- 响应结果支持 UTF-8 / GBK / ISO-8859-1 编码解码
- 多种主题：暗黑、明亮、暖色、森林
- 响应面板可全屏、可拖动调整宽度

## 项目结构

```
curl_to_fetch/
├── index.html                  # Vite 入口
├── package.json
├── vite.config.js
├── vitest.config.js
├── src/
│   ├── main.js                 # Vue 应用入口
│   ├── App.vue                 # 根组件
│   ├── components/             # Vue 组件
│   │   ├── TheHeader.vue
│   │   ├── ControlBar.vue
│   │   ├── CurlInput.vue
│   │   ├── CustomHeaders.vue
│   │   ├── ActionBar.vue
│   │   ├── FetchOutput.vue
│   │   ├── ResizeHandle.vue
│   │   ├── ResponsePanel.vue
│   │   └── Toast.vue
│   ├── composables/            # 组合式逻辑
│   │   ├── useTheme.js
│   │   └── useCurlConverter.js
│   ├── parser/                 # curl 解析器
│   │   ├── tokenizer.js
│   │   ├── parser.js
│   │   └── index.js
│   ├── generator/              # fetch 代码生成器
│   │   └── generateFetch.js
│   ├── executor/               # 页面内 fetch 执行器
│   │   └── executeFetch.js
│   ├── utils/                  # 工具函数
│   │   ├── escape.js
│   │   └── toast.js
│   └── styles/                 # 全局样式与主题变量
│       ├── variables.css
│       └── global.css
└── tests/                      # 单元测试
    ├── parser.test.js
    └── generator.test.js
```

## 核心设计说明

- **组件化**：页面被拆分为多个独立的 `.vue` 组件，各自负责一块 UI。
- **Composables**：业务逻辑集中到 `useTheme` 和 `useCurlConverter`，避免全局变量散落。
- **解析器与生成器分离**：`parser/` 负责把 curl 命令解析成结构化对象，`generator/` 负责生成 fetch 代码字符串，便于单独测试。
- **单元测试**：使用 Vitest 对解析器和生成器进行测试，保证核心转换逻辑稳定。
