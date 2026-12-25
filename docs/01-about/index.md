# 关于灵动MC

灵动MC（LightingMinecraft）是一个拥有悠久历史的公益、开放型 Minecraft 服务器组织。自 2015 年创立以来，服务器经历了多个周目与数次低谷，如今以全新的技术栈重新上线，继续为玩家提供稳定、友好的联机环境。

## 服务器概览

| 项目 | 说明 |
| --- | --- |
| 服务器名称 | 灵动MC（LightingMinecraft） |
| 定位 | 公益、开放、社区驱动的 Minecraft Java 版服务器 |
| 服务器地址 | `ldmc.neboer.site`（IPv4）/ `ldmc6.neboer.site`（IPv6） |
| 服务端核心 | Paper `26.3`（build `277`）+ Velocity 代理，运行于 Java 25 |
| 登录方式 | AsterYggdrasil 外置登录（`https://ldmc-skin.neboer.site`） |
| 卫星地图 | BlueMap：`https://ldmc-bluemap.neboer.site` |
| 在线状态与公告 | 以游戏内 MOTD 与官方 QQ 群通知为准 |

## 服务架构

```mermaid
flowchart LR
    Player["Java 版玩家"] --> Gate["mc-gate :25575"]
    Gate --> Velocity["Velocity 代理"]
    Velocity --> Paper["Paper 26.3 主世界"]
    Player -. 外置登录 .-> Skin["AsterYggdrasil\nldmc-skin.neboer.site"]
    Paper --> Map["BlueMap\nldmc-bluemap.neboer.site"]
    Paper --> Bot["QQ 机器人（QueQiao）"]
    Bot --> Group["QQ 交流群"]
```

::: info 当前仅支持 Java 版
服务器当前未部署基岩版跨服（Geyser / Floodgate），请使用 Java 版客户端，并通过 `authlib-injector` 配置外置登录后进入。
:::

## 社区与玩法

- **自由生存与创造**：支持自由建造、合作工程与定期活动派对。
- **权限分层**：玩家默认分为实习玩家（`newbee`）与正式玩家（`member`），管理员为 `admin`。
- **领地与保护**：正式玩家可创建领地、使用锁箱；管理员具备日志审计与回滚能力。
- **公平游戏**：服务器安装反作弊插件，禁止任何形式的外挂、透视与恶意消耗资源行为。

详细玩法请阅读 [玩家指南](../02-player-guide/)，权限与运维说明请阅读 [管理员指南](../03-admin-guide/)。

## 延伸阅读

- [发展历史](./history.md)：2015 年至今的周目变迁与大事记
- [关于本站](./website.md)：官网、开源许可与致谢
- [用户协议](./terms-of-service.md)：服务器使用规则与权责说明
