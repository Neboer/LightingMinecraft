# 管理员指南

本指南面向灵动MC（LDMC）Sheffy 周目的**运营管理员**，说明管理职责边界、权限架构、LuckPerms 操作与常用管理插件命令。

::: info 适用版本
服务端：Paper `26.3` build `277`（Java 25），Velocity 入口代理，**仅 Java Edition**（当前未部署 Bedrock 互通）。外置登录与皮肤站：`https://ldmc-skin.neboer.site`。
:::

## 角色与职责

| 角色 | 身份来源 | 职责范围 | 不具备的权限 |
| --- | --- | --- | --- |
| **管理员（`admin` 组）** | 游戏内 LuckPerms `admin` 组 | 玩家组调整（仅 `newbee`/`member`）、领地/锁箱管理、CoreProtect 查证与回档、封禁禁言、背包查看与回滚、隐身与反作弊告警 | 集群、数据库、RCON、OpenBao、`lp editor`、编辑组权限 |
| **服主 / 运维（Owner）** | 原版 `OP` + 集群 RCON / 控制台 | 权限组定义、`admin` 授权、插件配置与 GitOps 变更、维护模式、服务器启停与备份 | — |

- **没有 `ops` 权限组**：服主/运维直接使用原版 `OP` 与集群 RCON/控制台，不通过 LuckPerms 建组代管。
- 管理员与服主的分界线是：**管理员处理玩家事务，服主处理服务端与权限规则本身。**

## 职责清单

管理员日常负责：

1. **玩家组调整**：将新玩家设为 `newbee`（实习玩家）或 `member`（正式玩家）。
2. **违规处理**：封禁、临时封禁、禁言、警告与历史查询（LibertyBans）。
3. **破坏与纠纷取证**：本插件记录查询与回档（CoreProtect），背包/末影箱核查（InvSee++、InventoryRollbackPlus）。
4. **领地与锁箱事务**：管理他人领地（Dominion）、强制检查/解锁箱子（Bolt）。
5. **值班与巡检**：隐身值班（Vanish++）、关注反作弊告警（GrimAC）、查看 TPS（TabTPS）。

## 权限边界

### 可以做

- 查看权限组与玩家身份：`/lp user <玩家名> info`
- 调整玩家组：`parent set newbee` / `parent set member`
- 使用 `admin` 组已授予的管理插件权限（见[权限体系参考](permissions-reference.md)）

### 禁止做

::: warning 明确禁止
以下操作仅限服主/运维，管理员在游戏内执行会被 LuckPerms 拒绝：

- 编辑 `admin` 组、`default` 组或任何组的权限节点；
- 将玩家设为 `admin`（含 `parent add admin`）；
- 使用 `lp editor`（Web 编辑器）；当前 `admin` 组已显式设置 `luckperms.editor false`、`luckperms.bulkupdate false`；
- 修改插件配置文件、直接写数据库或绕过 GitOps 修改权限。
:::

如需变更上述内容，请按“升级规则”提交给服主。

## 升级规则

遇到超出管理员权限的事务，按以下路径升级：

```mermaid
flowchart TD
    A["玩家事务 / 异常事件"] --> B{"是否在 admin 权限内？"}
    B -- 是 --> C["管理员按指南处理并留存记录"]
    B -- 否 --> D{"类型？"}
    D -- "权限规则 / 分组 / default 指针" --> E["提交服主：修改 GitOps 权限脚本并经 RCON 应用"]
    D -- "涉及 admin / 服主账号 / OP 权限" --> E
    D -- "插件配置 / 服务异常 / 维护模式" --> F["联系服主/运维：集群操作、重启、备份"]
    D -- "经济纠纷 / 大规模回档" --> F
    E --> G["服主确认后执行，并记录原因"]
    F --> G
```

升级时至少提供：**玩家名（或 UUID）、发生时间、现象/证据（截图、坐标、CoreProtect 查询条件）、已采取的操作**。

## 文档导航

- [权限体系参考](permissions-reference.md)：三级组结构、完整权限矩阵、Dominion 限额、`default` 指针切换与 `lp editor` 策略
- [LuckPerms 命令速查](lp-commands.md)：哪些命令 `admin` 可执行，哪些必须走 OP/RCON
- [管理插件速查](moderation-tools.md)：CoreProtect、LibertyBans、InvSee++、InventoryRollbackPlus、Vanish++、Maintenance、GrimAC、TabTPS

::: tip 公共信息
玩家接入地址：`ldmc.neboer.site`（IPv4）/ `ldmc6.neboer.site`（IPv6）；皮肤站：`https://ldmc-skin.neboer.site`；在线地图：`https://ldmc-bluemap.neboer.site`。
:::
