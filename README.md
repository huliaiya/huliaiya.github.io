<div align="center">

<img src="https://raw.githubusercontent.com/huliaiya/huliaiya.github.io/main/assets/logo.png" width="120" height="120" style="border-radius: 50%;" />

# 📦 Huli 资源仓库

**为手机容器 / Linux 环境准备的一键脚本与工具集合**

无需复杂配置，复制命令即可使用

<br>

[![](https://img.shields.io/badge/🌐_访问资源页面-6366f1?style=for-the-badge)](https://huliaiya.github.io/)
[![](https://img.shields.io/badge/GitHub-333?style=for-the-badge&logo=github&logoColor=white)](https://github.com/huliaiya/huliaiya.github.io)

</div>

---

## 📋 目录

- [ℹ️ 关于本站](#️-关于本站)
- [🧩 插件列表](#-插件列表)
- [📜 脚本列表](#-脚本列表)
- [🌐 Chromium 一键安装脚本](#-chromium-一键安装脚本)
- [🔄 Linux 一键换源脚本](#-linux-一键换源脚本)
- [📂 全部仓库](#-全部仓库)
- [💖 赞助支持](#-赞助支持)

---

## ℹ️ 关于本站

| 图标 | 说明 |
|:---:|------|
| 🧩 | **插件集合** — 精选实用的 AstrBot 插件与其他工具插件，开箱即用 |
| 📜 | **脚本仓库** — 一键 Shell 脚本，手机容器、Linux 环境配置不求人 |
| 🚀 | **简单易用** — 复制命令即可执行，无需复杂配置，新手友好 |
| 📂 | **全部仓库** — 收录名下全部 26 个仓库，原创与 Fork 一目了然 |
| 🔧 | **持续更新** — 更多插件与脚本正在开发中，欢迎 Star 关注 |

---

## 🧩 插件列表

| 图标 | 名称 | 说明 | 适用平台 |
|:---:|--------|------|---------|
| 🦊 | [狐狸插件](https://github.com/huliaiya/hulichajian) | AstrBot 消息记录插件 · 18 平台全覆盖 · MySQL 存储 · Web 管理面板 · 全文搜索 | AstrBot / Python |

---

## 📜 脚本列表

| 图标 | 名称 | 说明 | 适用平台 |
|:---:|--------|------|---------|
| 🌐 | [chromium.sh](scripts/chromium.sh) | Chromium 一键安装 / 更新 · 自动去 snap · 国内镜像 · 版本锁定 | Debian / Ubuntu |
| 🔄 | [change-mirrors.sh](scripts/change-mirrors.sh) | Linux 一键换源 · 支持 30+ 发行版 · 国内/教育/海外镜像 · 自动备份 | Debian/Ubuntu/CentOS/RHEL/Fedora/Arch/Alpine/Gentoo/openSUSE 等 |

---

## 🌐 Chromium 一键安装脚本

### 🚀 一键执行命令

```bash
curl -sL https://huliaiya.github.io/scripts/chromium.sh -o /tmp/chromium.sh && sudo bash /tmp/chromium.sh
```

> 💡 **操作提示**：用鼠标选中上面的命令 → 右键复制 → 粘贴到终端回车

### 📝 使用步骤

| 步骤 | 说明 |
|------|------|
| **Step 1** | 确保设备已安装 **curl** 和 **sudo**（手机容器请先进入 Debian/Ubuntu 环境） |
| **Step 2** | 复制上面的一键命令，粘贴到终端执行 |
| **Step 3** | 根据提示选择 **1.安装** 或 **2.更新**（默认 1，30 秒自动确认） |
| **Step 4** | 等待安装完成，脚本会自动验证版本、路径、运行状态并锁定版本 |

### ⚙️ 脚本特性

| 特性 | 说明 |
|------|------|
| 🌐 智能镜像 | 自动检测国内/国外网络，国内走 USTC 镜像，国外走官方源 |
| 🚫 防 snap | 自动屏蔽 snap 版 chromium-browser，确保安装原生 deb 包 |
| 🔗 依赖解析 | 递归解析所有依赖并设置高优先级，避免依赖冲突 |
| 📊 进度显示 | 带进度条、旋转动画和实时状态，过程一目了然 |
| 🔄 失败重试 | 网络下载失败自动重试最多 3 次 |
| 🔒 版本锁定 | 安装完成后自动 apt-mark hold，防止系统更新破坏 |

### ⚠️ 注意事项

- 此脚本仅支持 **Debian / Ubuntu** 系发行版
- 需以 **root** 或 **sudo** 运行
- 适用于：手机 proot 容器、Linux Deploy、Termux 的 proot-distro 等环境

---

## 🔄 Linux 一键换源脚本

### 🚀 一键执行命令

```bash
curl -sL https://huliaiya.github.io/scripts/change-mirrors.sh -o /tmp/change-mirrors.sh && sudo bash /tmp/change-mirrors.sh
```

> 💡 **操作提示**：用鼠标选中上面的命令 → 右键复制 → 粘贴到终端回车

### 📝 使用步骤

| 步骤 | 说明 |
|------|------|
| **Step 1** | 确保设备已安装 **curl** 和 **sudo**，需以 root 或 sudo 权限运行 |
| **Step 2** | 复制上面的一键命令，粘贴到终端执行 |
| **Step 3** | 根据提示选择镜像类型（默认/教育网/海外）、协议（http/https）等 |
| **Step 4** | 脚本自动备份原配置、替换源、升级软件，完成后输出结果 |

### ⚙️ 脚本特性

| 特性 | 说明 |
|------|------|
| 🖥️ 多发行版 | 支持 Debian/Ubuntu/CentOS/RHEL/Fedora/Arch/Alpine/Gentoo/openSUSE 等 30+ 发行版 |
| 🌐 多镜像源 | 内置阿里云、腾讯云、华为云、清华、中科大、浙大等 18+ 国内主流镜像 |
| 🏫 教育网支持 | 支持教育网镜像（清华、北大、浙大、上交、华科等），校园网用户首选 |
| 🌍 海外镜像 | 支持海外官方源模式，适合境外服务器使用 |
| 🔐 协议选择 | 支持 http / https 协议自由切换 |
| 💾 自动备份 | 替换前自动备份原软件源配置，随时可恢复 |
| 📦 EPEL 支持 | CentOS/RHEL 可选择安装 EPEL 扩展源 |
| ⬆️ 软件升级 | 换源完成后可选择是否一键升级全部软件包 |

### ⚠️ 注意事项

- 支持大多数主流 **Linux** 发行版（Debian/Ubuntu/CentOS/RHEL/Fedora/Arch/Alpine/Gentoo/openSUSE 等）
- 需以 **root** 或 **sudo** 运行
- 脚本会自动备份原始配置，如有问题可手动恢复备份文件

---

## 📂 全部仓库

GitHub [@huliaiya](https://github.com/huliaiya?tab=repositories) 名下共 26 个仓库：24 个公开、2 个私有（私有仓库仅列名称与简介，不提供链接）。

### 原创项目（11）

| 图标 | 仓库 | 说明 | 语言 / 类型 |
|:---:|------|------|------|
| 🦊 | [hulichajian](https://github.com/huliaiya/hulichajian) | 狐狸插件：AstrBot 全平台聊天消息记录，MySQL 存储、Web 管理面板与全文搜索。 | Python · AstrBot |
| 📸 | [Mugshot](https://github.com/huliaiya/Mugshot) | 基于 TRSS-Yunzai 的设备状态远程查看系统：群内发送指令，即可查看 Android 设备的前台应用、屏幕、电量、温度、网络与使用时长。 | Kotlin · TRSS-Yunzai |
| 🧠 | [trss-yunzai-plugin-skill](https://github.com/huliaiya/trss-yunzai-plugin-skill) | 给 AI 编码助手（Claude Code / Trae 等）用的 TRSS-Yunzai 插件开发 Skill，也可当作人类可读的开发手册。 | Agent Skill · JavaScript |
| 💬 | [hulibot](https://github.com/huliaiya/hulibot) | 基于 Linux QQ NT 的 OneBot 11 协议端：不修改 QQ 二进制、不注入，提供 HTTP / 正向 WS / 反向 WS。 | TypeScript · OneBot 11 |
| 🐦 | [astr-twitter](https://github.com/huliaiya/astr-twitter) | AstrBot 的 X / Twitter 链接解析插件：自动抓取推文里的视频、图片与 GIF 并发到会话。 | Python · AstrBot |
| 🔌 | [huliapi](https://github.com/huliaiya/huliapi) | huliapi（胡里 API）：可直接部署的 API 分发与管理平台，内置接口管理、计费、卡密、限流防刷、邮件 / Webhook 推送与 MCP。 | PHP · Web 平台 |
| 🎮 | [NetEase-Plugin](https://github.com/huliaiya/NetEase-Plugin) | TRSS-Yunzai 网易游戏插件：通过网易大神查询游戏战绩、赛季数据、周报与好友数据，支持网页扫码登录。 | JavaScript · TRSS-Yunzai |
| 🌐 | [huliaiya.github.io](https://github.com/huliaiya/huliaiya.github.io) | 本站源码：资源导航页与一键脚本（Chromium 安装、Linux 换源）。 | 站点 · Shell |
| 🎨 | `BootElevate`（私有） | miuix_app：把小米 HyperOS / MiuiX 设计语言做成 Flutter 模板，亮暗双主题、Token 化设计系统、路由与持久化契约一次给全。 | Dart · Flutter |
| 🚪 | `model-gateway`（私有） | 零运行时依赖的 OpenAI 兼容模型网关：多 provider 聚合、Key 鉴权、限流与用量统计，自带状态面板。 | Node.js · 网关 |
| 📦 | [k20prolinux](https://github.com/huliaiya/k20prolinux) | 占位仓库，目前仅有一份 README，暂无代码。 | 占位 |

### Fork 的仓库（15）

| 图标 | 仓库 | 说明 | 语言 / 类型 |
|:---:|------|------|------|
| 🤖 | [huliCode](https://github.com/huliaiya/huliCode) | HuliCode：Android 上的通用 AI Coding Agent，内置 Linux 开发环境与代码编辑器，支持 MCP 协议、本地与远程 SSH。 | Kotlin · Fork 自 jieapi/AiCode |
| 🔀 | [Agent2API](https://github.com/huliaiya/Agent2API) | AI 路由网关 + Agent 客户端接管：统一 OpenAI / Anthropic 等模型接口，集中管理账号路由、模型映射、网关 Key 与请求报告。 | Rust · Fork 自 aimod-cc/Agent2API |
| 🖥️ | [hongmi-ubuntu](https://github.com/huliaiya/hongmi-ubuntu) | huliboot（Redmi K20 Pro）Ubuntu 24.04 构建项目：预编译内核 + U-Boot，由 GitHub Actions 一键产出 GNOME 桌面系统镜像。 | Shell · Fork 自 GengWei1997/linux-xiaomi-raphael-uboot |
| ☘️ | [OpenShamrock](https://github.com/huliaiya/OpenShamrock) | OpenShamrock 的 QQ 9.2.95 适配分支：让 Shamrock 继续在 QQ 9.2.95 上加载，保持 OneBot HTTP 与反向 WebSocket 可用。 | OneBot · Fork 自 ion-aluminium/OpenShamrock-QQ-9.2.95-adapt |
| 🔑 | [Aisupass](https://github.com/huliaiya/Aisupass) | AISUPASS：对话式的 Android 提权助手，提供多种提权方式。 | Dart · Fork 自 dugongzi/Aisupass |
| 🛠️ | [craft-anything](https://github.com/huliaiya/craft-anything) | 看懂任意网站、App 或游戏如何工作，再让 AI 为你造一个自己的版本；纯 Rust 的 clean-room 引擎。 | Rust · Fork 自 storytold/craft-anything |
| 🆓 | [dsh-our-free-model](https://github.com/huliaiya/dsh-our-free-model) | DeepSeek Harness 免费模型插件：装上即可使用免费车道，无需登录、注册或填写 API Key。 | DSH 插件 · Fork 自 Ebony-Vinyl/dsh-our-free-model |
| 📱 | [workbuddy-agent-apk](https://github.com/huliaiya/workbuddy-agent-apk) | 把 Go 网关、账号池面板与 DSH Agent 内核打进一个 Android APK：不用电脑、Docker 或服务器，装上手机就是后端。 | Android · Go · Fork 自 Hy-ou/workbuddy-agent-apk |
| 🐳 | [docker_k20pro](https://github.com/huliaiya/docker_k20pro) | 为 Redmi K20 Pro（raphael）编译支持 Docker 的 4.14 内核，产出可直接刷入的 boot-docker.img。 | Shell · 内核 · Fork 自 lzh86868/docker_k20pro |
| 🐧 | [linuxdeploy](https://github.com/huliaiya/linuxdeploy) | Linux Deploy：在 Android 设备上以 chroot 方式快速安装并运行 GNU/Linux 发行版。 | Java · Fork 自 meefik/linuxdeploy |
| 🔗 | [Secluded-Adapter](https://github.com/huliaiya/Secluded-Adapter) | TRSS-Yunzai 的 Secluded Bot 适配器插件。 | JavaScript · Fork 自 Lovely02Y/Secluded-Adapter |
| 🎵 | [DouYin-Plugin](https://github.com/huliaiya/DouYin-Plugin) | TRSS-Yunzai 抖音适配器插件：基于 douyin.ts，支持抖音私聊 / 群聊消息收发与事件处理。 | JavaScript · Fork 自 dmmdekkd/DouYin-Plugin |
| 📲 | [deepseek-harness-android-updater](https://github.com/huliaiya/deepseek-harness-android-updater) | 把 DeepSeek Harness（DSH）打包成可直接安装的 Android APK，让 AI 免 Root 真正操作手机。 | Android · Fork 自 hkx521/deepseek-harness-android-updater |
| 📊 | [zhenxun_bot_android_ui](https://github.com/huliaiya/zhenxun_bot_android_ui) | 真寻 Bot 的 Android 管理后台：查看运行状态、管理插件与群组、处理好友和群请求、浏览数据库，毛玻璃界面。 | Kotlin · Fork 自 YuS1aN/zhenxun_bot_android_ui |
| 🌸 | [WaifuHub](https://github.com/huliaiya/WaifuHub) | 二次元角色 / 今日老婆公共图片投递与收集仓库，欢迎通过 Pull Request 投稿。 | 图库 · Fork 自 MimoKit/WaifuHub |

---

<div align="center">

## 💖 赞助支持

**如果这些工具对你有帮助，欢迎请作者喝杯咖啡 ☕**

你的支持是持续更新的动力 ❤️

</div>

<div align="center">

| 💙 支付宝 | 💚 微信 | 💖 爱发电 |
|:---:|:---:|:---:|
| <img src="https://raw.githubusercontent.com/huliaiya/huliaiya.github.io/main/assets/alipay.png" width="160" height="160" alt="支付宝收款码" /> | <img src="https://raw.githubusercontent.com/huliaiya/huliaiya.github.io/main/assets/wechat.png" width="160" height="160" alt="微信收款码" /> | <img src="https://raw.githubusercontent.com/huliaiya/huliaiya.github.io/main/assets/afdian.png" width="160" height="160" alt="爱发电主页码" /> |

</div>

<div align="center">

[![](https://img.shields.io/badge/💖_前往爱发电主页-ff69b4?style=for-the-badge)](https://www.ifdian.net/a/hulihulihuli)

扫码后请备注你的昵称，感谢支持 ❤️

</div>

---

<div align="center">

Made with 🔥 and ❤️ by **Huli**

</div>
