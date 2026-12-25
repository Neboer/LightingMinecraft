# 权限体系参考

本文档说明 Sheffy 周目的权限架构：**LuckPerms 5.5.95**（分组与节点）、**Dominion 4.9.10-release**（领地限额，`plugins/Dominion/limitations/{newbee,member}.yml`）、**VaultUnlocked 2.21.1**（经济与权限桥接）。

## 组件与版本

| 组件 | 版本 | 在权限体系中的职责 |
| --- | --- | --- |
| **LuckPerms** | `5.5.95` | 组、权重、继承、权限节点与玩家组分配；数据存于 `game-db` 的 `ldmc_luckperms` |
| **Dominion** | `4.9.10-release` | 领地创建/管理（命令根 `/dom`，别名 `/dominion`）；按组加载 `plugins/Dominion/limitations/<group>.yml` 限额，使用 `dominion.limit.member` 等节点匹配限额组 |
| **VaultUnlocked** | `2.21.1` | 插件间的经济与权限桥接层（注册 Vault 经济/权限服务）；当前 Dominion 经济收费为关闭状态，不向玩家收费 |
| **HuskHomes** | `4.11.2` | 家数量与传送命令权限（`huskhomes.max_homes.*` 等） |
| **Bolt** | `1.2.37` | 锁箱/解锁节点（`bolt.lock`、`bolt.command.*`、`bolt.admin.*`） |
| **ImageFrame** | `2026.1.7` | 自定义图片展示（`imageframe.create`、`imageframe.admin`） |
| **CoreProtect** | `25.0` | 方块与箱子记录（`coreprotect.coreprotect`、`coreprotect.status`、`coreprotect.help`、`coreprotect.co` 及 `coreprotect.inspect/lookup/rollback/restore`） |

## 分组结构

```mermaid
flowchart LR
    D["default<br/>新玩家入口指针<br/>weight 0"] --> M["member<br/>正式玩家 · weight 20"]
    M --> N["newbee<br/>实习玩家 · weight 10"]
    A["admin<br/>管理员 · weight 80"] --> M
```

- 组按权重生效：`admin`（80）> `member`（20）> `newbee`（10）；高权重组节点覆盖低权重组。
- `newbee` 与 `member` 不写 `coreprotect.*` 负向通配节点：未授予即默认拒绝（例如 `/co inspect` 返回无权限）。
- **不创建 `ops` 组**：服主/运维使用原版 `OP` + RCON/控制台。
- `default` 不承载业务权限，仅作为新玩家默认加入的指针。

## 权限矩阵

| 维度 | `newbee`（实习玩家） | `member`（正式玩家） | `admin`（管理员） |
| --- | --- | --- | --- |
| **Weight** | `10` | `20` | `80` |
| **继承** | — | `newbee` | `member` |
| **建造/破坏** | 允许（领地外） | 允许 | 允许 + 领地管理豁免 |
| **Dominion 创建** | 禁止（`dominion.create false`、限额 `0`；见下方说明） | 允许（`dominion.limit.member true`） | `dominion.admin true`（绕过限制、管理他人领地） |
| **Dominion 限额** | 主领地 `0`、子领地深度 `0`、领地传送关闭 | 主领地 `6` 个、水平 `256×256`（`size-max 256×384×256`，全高 `-64`～`320`）、子领地深度 `3`（子领地不占主领地配额） | 不受限额约束 |
| **Dominion 自动清理** | — | `30` 天未上线自动清理 | 可管理他人领地 |
| **家（HuskHomes）** | `1` 个（`huskhomes.max_homes.1 true`） | `5` 个（`huskhomes.max_homes.5 true`） | `10` 个 + `tp` / `tphere` / `tppos` |
| **Bolt 锁箱** | 禁止（`bolt.lock false`、`bolt.command.lock/unlock false`） | 允许锁箱与授权（`bolt.lock true`） | `bolt.admin.* true`（强制检查/开箱/解锁） |
| **GSit** | 允许（`gsit.use true`） | 允许 | 允许 |
| **ImageFrame** | 禁止（`imageframe.create/admin false`） | 允许创建（`imageframe.create true`） | 允许 + `imageframe.admin true` |
| **CoreProtect** | 禁止（未授予任何 `coreprotect.*` 节点，默认拒绝） | 禁止（未授予任何 `coreprotect.*` 节点，默认拒绝） | `coreprotect.coreprotect` / `status` / `help` / `co` / `inspect` / `lookup` / `rollback` / `restore` |
| **LibertyBans** | — | — | `libertybans.*`（封禁/禁言/警告/历史） |
| **InvSee++ / InventoryRollbackPlus** | — | — | `invseeplusplus.*` / `inventoryrollbackplus.*` |
| **Vanish++ / GrimAC** | — | — | `vanishpp.*`；`grim.alerts`、`grim.verbose` |
| **LuckPerms 管理** | — | — | 仅查看与调整 `newbee`/`member` 玩家（见下表） |

## Dominion 限额细节

Dominion 按 LuckPerms 节点匹配 `plugins/Dominion/limitations/` 下的限额文件（`member.yml`、`newbee.yml`），这两个文件随 GitOps `ldmc-plugin-configs` 同步到服务器；调整限额应修改源文件并经 GitOps 应用，而不是只改运行中的文件。

| 字段 | `member.yml` | `newbee.yml` |
| --- | --- | --- |
| `priority` | `20` | `10` |
| `economy.enable` | `false` | `false` |
| `teleportation.enable` | `true`（冷却/延迟 `0`） | `false` |
| `amount-all-over-the-world` | `6` | `0` |
| `do-not-count-subs` | `true`（子领地不占主领地配额） | `false` |
| `world-limitations.default.amount` | `6` | `0` |
| `size-max-x / y / z` | `256 × 384 × 256`（水平 `256×256`，全高 `-64`～`320`） | `0 / 0 / 0` |
| `size-min-x / y / z` | `4 × 4 × 4` | `4 × 4 × 4` |
| `max-sub-dominion-depth` | `3` | `0` |
| `no-lower-than` / `no-higher-than` | `-64` / `320` | `-64` / `320` |
| `auto-include-vertical` | `true`（全高圈地） | `false` |

::: info Dominion 限额文件说明
`member` 与 `newbee` 的领地数量、尺寸、子领地深度与传送开关均以上表对应文件为准；`30` 天不活跃自动清理由 `plugins/Dominion/config.yml` 的 `auto-clean-after-days` 控制（同样随 GitOps 同步）。管理员通过 `dominion.admin` 可绕过限额并管理他人领地。
:::

::: info 经济说明
Dominion 的 `economy.enable` 在两个限额文件中均为 `false`，`price-per-block` 与 `refund-rate` 均为 `0`。VaultUnlocked 作为 Vault 经济/权限桥接已就位，但当前阶段领地不收费。
:::

## 管理员 LuckPerms 节点

`admin` 组由服主在 GitOps 权限脚本中定义，与 LuckPerms 相关的节点如下：

管理员的 `parent set` 能生效还依赖 LuckPerms `config.yml` 中的 `argument-based-command-permissions: true`（否则参数级权限节点不生效）。开启后，在 `newbee`/`member` 之间切换其他玩家还需以下前置节点，缺少任一节点命令都会被拒绝：

| 前置节点 | 说明 |
| --- | --- |
| `luckperms.user.parent.set` | 允许执行 `parent set` 子命令 |
| `luckperms.user.parent.set.modify.others`（或 `luckperms.modify.user.others`） | 允许修改其他玩家的组 |
| `luckperms.user.parent.set.usecontext.global`（或 `luckperms.usecontext.global`） | 允许在全局上下文执行 |

| 节点 | 值 | 说明 |
| --- | --- | --- |
| `luckperms.user.info` | `true` | 查看玩家组与继承 |
| `luckperms.user.parent.set` | `true` | 前置：允许执行 `parent set` |
| `luckperms.user.parent.set.modify.others` | `true` | 前置：允许修改其他玩家（等效 `luckperms.modify.user.others`） |
| `luckperms.user.parent.set.usecontext.global` | `true` | 前置：允许全局上下文（等效 `luckperms.usecontext.global`） |
| `luckperms.user.parent.set.newbee` | `true` | 将玩家设为实习玩家 |
| `luckperms.user.parent.set.member` | `true` | 将玩家设为正式玩家 |
| `luckperms.group.listmembers` | `true` | 查看组成员列表 |
| `luckperms.user.parent.set.admin` | `false` | 禁止设为管理员 |
| `luckperms.user.parent.add.admin` | `false` | 禁止追加管理员组 |
| `luckperms.group.permission.*` | `false` | 禁止编辑任何组权限 |
| `luckperms.group.parent.*` | `false` | 禁止改组成员继承 |
| `luckperms.editor` | `false` | 禁止 Web 编辑器 |
| `luckperms.bulkupdate` | `false` | 禁止批量更新 |

::: warning 继承注意
`admin` 继承自 `member`，因此上表 `false` 节点会**显式覆盖**继承来的权限，确保即使后续 `member` 被加入类似节点，管理员仍无法越权。
:::

## 新玩家默认身份切换（`default` 指针）

`default` 组仅作为新玩家入口指针，不写业务权限。**当前指针：`default → member`**，即现阶段新玩家进服自动获得正式玩家身份。

### 切换为 `newbee`（实习玩家）

::: warning 安全迁移提醒
将 `default` 指向 `newbee` 后，所有**未显式分配组**的玩家会立即被降级为实习玩家。务必先为现有老玩家显式设置 `member`，再切换指针，避免无差别降级。
:::

```text
# 1. 先盘点当前依赖 default 的老玩家（服主/RCON）
lp group default listmembers

# 2. 为每位老玩家显式设为 member
lp user <玩家名> parent set member

# 3. 确认已无遗漏后，切换 default 指针
lp group default parent set newbee
```

### 切回 `member`

```text
lp group default parent set member
```

### 规则

- 切换命令仅限 **OP / RCON / 控制台**执行；`admin` 组无 `luckperms.group.*` 写权限。
- 组权限与指针的权威来源是 GitOps 仓库中的 `groups-commands.txt` 与 `groups-export.json`。变更应修改源文件并经 RCON 应用，而不是只改运行中的数据库。
- 切换后新玩家进服即按新指针生效；已显式设置组的玩家不受影响。

## 为什么对管理员禁用 `lp editor`

`lp editor` 会把整份 LuckPerms 权限树上传到外部 Web 服务，并生成可写回数据库的链接。当前策略将其排除在常规入口之外：

1. **GitOps 一致性**：权限源文件在仓库中受审阅与版本管理，通过编辑器直接改 MariaDB 会造成运行态与仓库漂移。
2. **数据外泄面**：整份权限树（含组结构、玩家 UUID 列表）会离开内网；即使可经集群代理访问，也不应作为管理入口。
3. **越权风险**：编辑器可绕过 `admin` 组的禁止节点，直接改 `admin` 组或任意权限，破坏“管理员只管 `newbee`/`member`”的边界。
4. **审计与回滚**：Git 提交比编辑器链接更易审计、对比与回滚。

::: tip 正确流程
需要变更组权限时：修改仓库 `groups-commands.txt`（必要时同步导出快照）→ 提交审阅 → 服主通过 RCON 逐行执行 → 在游戏内用 `/lp user <玩家> info` 验证。
:::
