# 灵动MC 文档中心

欢迎来到 **灵动MC（LightingMinecraft）** 文档中心。本套文档面向 Java 版玩家、新成员与服务器管理员，系统整理服务器接入、玩法规则、权限体系与后台运维说明。

- 刚加入服务器？从 [关于灵动MC](./01-about/index.md) 和 [玩家指南](./02-player-guide/) 开始。
- 已是老玩家？直接查看 [玩家指南](./02-player-guide/) 了解当前玩法与权限。
- 负责服务器运维？请阅读 [管理员指南](./03-admin-guide/)。

## 快速信息

| 项目 | 内容 |
| --- | --- |
| 服务器地址（IPv4） | `ldmc.neboer.site` |
| 服务器地址（IPv6） | `ldmc6.neboer.site` |
| 服务端核心 | Paper `26.3`（build `277`），运行于 Java 25，前置 Velocity 代理 |
| 游戏版本 | Minecraft Java 版（`26.3`） |
| 跨平台支持 | **仅 Java 版**；基岩版跨服当前未部署 |
| 登录鉴权 | AsterYggdrasil 外置登录：`https://ldmc-skin.neboer.site`（客户端经 `authlib-injector` 接入） |
| 卫星地图 | BlueMap：`https://ldmc-bluemap.neboer.site` |
| QQ 交流群 | `239434096` |

::: info 关于版本号
文档中出现的 `26.3` 为当前 Paper 服务端版本号，Java 版客户端请使用与之匹配的版本连接。若使用启动器自动选择版本，请确认版本与服务器一致。
:::

## 文档导航

### [01 · 关于灵动MC](./01-about/)

了解服务器背景、历史沿革、站点信息与用户协议。

- [关于灵动MC](./01-about/index.md)：服务器简介与常用入口
- [发展历史](./01-about/history.md)：从 2015 年至今的周目与大事记
- [关于本站](./01-about/website.md)：网站技术、开源许可与致谢
- [用户协议](./01-about/terms-of-service.md)：服务器使用规则与权责说明

### [02 · 玩家指南](./02-player-guide/)

面向玩家的接入与玩法说明，包括外置登录配置、常用命令、权限等级与领地/锁箱等系统。

- 客户端接入与外置登录
- 玩法系统与常用命令
- 玩家权限等级说明

### [03 · 管理员指南](./03-admin-guide/)

面向管理员的运维与治理说明，包括权限管理、插件使用、日志审计与数据恢复流程。

- 管理员权限与命令边界
- 核心插件运维（LuckPerms、CoreProtect、LibertyBans 等）
- 异常处理与回滚流程
