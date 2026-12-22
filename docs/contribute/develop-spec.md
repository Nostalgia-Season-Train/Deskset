# 开发规范

> 本规范定义数字桌搭的软件开发约定，包括项目结构、软件架构和开发流程。

数字桌搭根据领域驱动设计（Domain-Driven Design）的思想搭建项目结构和软件架构。项目结构采用单体仓库（Monorepo）组织，一个仓库管理多个项目（下称子包）并围绕子包开发，包和模块之间的依赖关系按垂直切片（Vertical Slice）划分。软件架构选择事件驱动架构（Event-Driven Architecture），进程之间使用事件总线进行通信。

我们通过钩子函数和构建工具，在构建时、提交时、推送时以及 CI/CD 流水线管道中运行自动化脚本实现开发规范的强制执行。

- [ ] apps 应用目录
- [ ] resources 资产目录：子包 + 许可证 + 静态资源
  - 是否需要同时下载许可证？
  - 注明 sideEffects: true 键值对的作用
  - resource- 单数前缀，表示分类而非目录

## 项目结构

### 子包

子包是在 packages 目录、cli 目录和 apps 目录下的文件夹，每个子包都有一个 `package.json` 配置文件，用于定义子包的基本信息、依赖项和脚本。

一个子包的结构：

```text
名称/
├── src/
├── index.ts
├── package.json
└── README.md
```
- [ ] 拥有分层的子包，不需要 src/ 目录

一个子包配置文件的字段：

```yaml
# 基本信息
name: @deskset/<名称>  # 除 @deskset 外，不应包含任何目录前缀，方便在目录间迁移
author: <作者>
version: <版本>
private: true
type: module
# 脚本
scripts:
  build:    # 构建 = 检查 + 测试 + 编译
  lint:     # 检查
  test:     # 测试
  compile:  # 编译
# 依赖项
dependencies:
devDependencies:
peerDependencies:
```

#### 子包的脚本配置 Scripts

所有子包都要有自己的检查（Lint）、测试（Test）和编译（Compile）脚本，即便不存在实际脚本文件也要保留上述字段，构建时会依次执行这些脚本命令以确保代码质量和代码功能一切正常。
- [ ] 需不需要代码格式化？
- [ ] 安装并配置这些工具

#### 子包的依赖项配置 Dependencies

按照依赖项类型（框架、开发工具、普通第三方库）和子包类型（packages 目录、cli 目录、apps 目录）确定依赖方式（dependencies、devDependencies、peerDependencies）。
- [ ] 重写下文子包类型

### 子包的类型

依据业务规则的子包进一步划分为支撑域、核心域和共享域三种类型。

附属域（Annex）：围绕核心域开发出的功能模块。
- manager 管理器：管理壁纸、部件和主题以及其他数字桌搭功能的界面
- wallpapers 壁纸：提供内联壁纸
- widgets 部件：提供内联部件
- [?] common 的具体实现，由该领域提供

核心域（Core）：数字桌搭的核心竞争力。核心域之间不相互依赖，每个核心域都能**单独部署**且各自拥有独立的**进程和配置文件**及自己管理自己的**生命周期**，可视作微服务
- deskbeauty 桌面美化：部件、壁纸和主题
- helper (桌面)助手：一个自循环智能体
- noteapi 笔记(应用)接口：在 Obsidian 里运行的插件，负责与数字桌搭通信

共享域（Share）：提供其他领域用到的共享代码。
- common 通用库：文件、日志和硬件监控等受到运行环境（浏览器、Node.js、Tauri）影响的模块
- ui 界面库
- utils 工具库

### 子包内部的层级

- [ ] 一个子包至少包含四个层级，<占位>
- [ ] 依赖关系

![垂直切片](/Vertical%20Slice.svg)

- [ ] 3 个核心域子包的分层示意图


## 软件架构

- [ ] 待定：阐述数字桌搭的运行时，按照有无 id 区分是否是 RPC 回调事件。
