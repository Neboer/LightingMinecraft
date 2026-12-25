# LuckPerms 命令速查

适用于 LuckPerms `5.5.95`。命令在**游戏内聊天**需以 `/lp` 开头；在 **RCON / 服务端控制台**可省略 `/`（下文统一写 `/lp`）。

::: info 权限来源说明
- **管理员（`admin` 组）**：仅被授予 `luckperms.user.info`、`luckperms.group.listmembers`，以及在 `newbee`/`member` 间调整玩家所需的 `luckperms.user.parent.set`、`luckperms.user.parent.set.modify.others`、`luckperms.user.parent.set.usecontext.global`、`luckperms.user.parent.set.newbee`、`luckperms.user.parent.set.member`。
- **前置配置**：`LuckPerms/config.yml` 必须启用 `argument-based-command-permissions: true`；即使启用，`parent set` 仍需要上面 3 个前置节点（`luckperms.user.parent.set`、`luckperms.user.parent.set.modify.others` 或 `luckperms.modify.user.others`、`luckperms.user.parent.set.usecontext.global` 或 `luckperms.usecontext.global`）才能切换其他玩家。
- **OP / RCON**：服主使用原版 `OP` 或集群 RCON/控制台，拥有完整 LuckPerms 管理能力。
- 表中“身份”一栏标明最低执行入口。管理员在游戏内无权限时，请勿绕过，直接交由服主执行。
:::

## 只读查询

| 命令 | 用途 | 身份 | 备注 |
| --- | --- | --- | --- |
| `/lp user <玩家名> info` | 查看玩家当前组、继承与生效节点 | `admin` 可在游戏内执行 | 最常用；排查“为什么他有这个权限” |
| `/lp group <组名> listmembers` | 查看某组成员 | `admin`（已授予 `luckperms.group.listmembers`） | 常用于盘点 `default`/`member` 成员 |
| `/lp listgroups` | 列出所有组 | 建议 **OP/RCON** | 未在 `admin` 授权清单内；游戏内可能无权限，失败时改由服主执行 |
| `/lp user <玩家名> permission check <节点>` | 检查某玩家是否拥有指定节点 | **OP/RCON** | 精确诊断节点来源与继承；未授予 `admin` |
| `/lp group <组名> permission info <节点>` | 查看节点在组上的设置 | **OP/RCON** | 排查组级覆盖 |
| `/lp info` | 查看 LuckPerms 运行状态、存储与版本 | **OP/RCON** | 用于确认数据源 |

## 调整玩家组

| 命令 | 用途 | 身份 | 备注 |
| --- | --- | --- | --- |
| `/lp user <玩家名> parent set member` | 设为正式玩家 | **`admin` 可在游戏内执行** | 已授予目标组节点及 3 个前置节点；需 `argument-based-command-permissions: true` |
| `/lp user <玩家名> parent set newbee` | 设为实习玩家 | **`admin` 可在游戏内执行** | 已授予目标组节点及 3 个前置节点；需 `argument-based-command-permissions: true` |
| `/lp user <玩家名> parent set admin` | 设为管理员 | **仅 OP/RCON** | `admin` 已被显式禁止（`luckperms.user.parent.set.admin false`） |
| `/lp user <玩家名> parent remove <组名>` | 移除显式组 | **仅 OP/RCON** | 可能使玩家回落到 `default` 指针 |
| `/lp user <玩家名> parent clear` | 清空玩家显式组 | **仅 OP/RCON** | 高危，会回到 `default` 指针 |

::: tip `parent set` 与继承
`parent set` 会替换玩家当前的显式组。由于 `admin → member → newbee`、`member → newbee` 的继承链，管理员只需在 `newbee` 与 `member` 之间切换；将玩家设为 `member` 后自动继承 `newbee` 的基础权限。
:::

## 排障：Verbose 与继承

```text
# 开启对指定玩家的权限检查追踪（游戏内输出）
/lp verbose on <玩家名>

# 关闭追踪
/lp verbose off

# 查看某玩家在某组/世界上下文下的生效节点
/lp user <玩家名> info
```

| 命令 | 用途 | 身份 |
| --- | --- | --- |
| `/lp verbose on <玩家名>` | 实时显示该玩家触发的权限判断与来源组 | **OP/RCON**（未授予 `admin`） |
| `/lp verbose off` | 停止追踪 | **OP/RCON** |

::: warning 性能提示
`verbose` 输出量大，仅针对单名玩家短时开启，排查完成后立即关闭。
:::

## 组管理（仅服主 / RCON）

以下命令会改变全局权限结构，**管理员一律不可执行**：

| 命令 | 用途 |
| --- | --- |
| `/lp creategroup <组名>` | 创建组 |
| `/lp deletegroup <组名>` | 删除组 |
| `/lp group <组名> setweight <数值>` | 设置组权重（`newbee 10` / `member 20` / `admin 80`） |
| `/lp group <组名> parent set <父组>` | 设置继承关系 |
| `/lp group <组名> permission set <节点> <true/false>` | 设置组权限节点 |
| `/lp group default parent set member` | 将新玩家入口指向 `member` |
| `/lp group default parent set newbee` | 将新玩家入口指向 `newbee` |
| `/lp editor` | Web 编辑器（**已对 `admin` 禁用**） |

## 禁止操作与反例

::: warning 管理员请勿执行
- `/lp group <组名> permission set ...` —— 编辑组权限，已被 `luckperms.group.permission.* false` 拒绝。
- `/lp group <组名> parent set ...` —— 修改继承，已被 `luckperms.group.parent.* false` 拒绝。
- `/lp user <玩家名> parent set admin` / `parent add admin` —— 提权，已被显式拒绝。
- `/lp editor`、`/lp bulkupdate` —— 分别被 `luckperms.editor false`、`luckperms.bulkupdate false` 拒绝。
- 任何绕过 LuckPerms 的命令（如 `/op`）—— 仅服主可用。
:::

## 典型流程

```text
# 新手转正
/lp user Steve parent set member

# 违规降级
/lp user Griefer parent set newbee

# 尽职调查：某玩家为何能锁箱？
/lp user Steve info

# 需要更细粒度排查时，请服主执行：
/lp user Steve permission check bolt.lock
/lp verbose on Steve
```

::: tip 变更后复核
每次组调整后，用 `/lp user <玩家名> info` 确认当前组与继承链符合预期；涉及 `default` 指针切换时，按[权限体系参考](permissions-reference.md)先迁移老玩家。
:::
