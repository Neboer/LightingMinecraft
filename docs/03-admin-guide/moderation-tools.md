# 管理插件速查

本文汇总管理员日常使用的已部署插件命令。除特别注明外，`admin` 组已具备对应权限；标注 **OP/RCON** 的命令表示当前未授予 `admin`，需由服主执行。

| 插件 | 版本 | 主要用途 | `admin` 权限 |
| --- | --- | --- | --- |
| CoreProtect | `25.0` | 方块/箱子记录查询与回档 | `coreprotect.coreprotect / status / help / co / inspect / lookup / rollback / restore` |
| LibertyBans | `1.2.0-M1` | 封禁、禁言、警告与历史 | `libertybans.*` |
| InvSee++ | `0.31.25` | 查看/编辑在线玩家背包与末影箱 | `invseeplusplus.*` |
| InventoryRollbackPlus | `1.8.6` | 背包/末影箱备份与恢复 | `inventoryrollbackplus.*` |
| Vanish++ | `1.2.4` | 隐身值班 | `vanishpp.*` |
| Maintenance | `5.1.1` | 维护模式开关 | 未授予（**OP/RCON**） |
| GrimAC | `2.3.74` | 反作弊告警与调试 | `grim.alerts`、`grim.verbose` |
| TabTPS | `1.4.3` | TPS/MSPT/性能信息 | 未单独授予（见下） |

## CoreProtect 25.0

方块与容器操作记录查询、回滚与恢复。数据存于 `game-db` 的 `ldmc_coreprotect`。

::: info 权限范围
`admin` 组拥有 `coreprotect.coreprotect`、`coreprotect.status`、`coreprotect.help`、`coreprotect.co`、`coreprotect.inspect`、`coreprotect.lookup`、`coreprotect.rollback`、`coreprotect.restore`。`newbee` 与 `member` 未授予任何 `coreprotect.*` 节点，按默认拒绝处理，无需额外配置负向通配节点。
:::

管理员可以使用以下命令（也支持带命名空间的 `/coreprotect:inspect`、`/coreprotect:lookup` 等写法）：

| 命令 | 作用 | 说明 |
| --- | --- | --- |
| `/co inspect`（`/co i`） | 切换检查模式 | 开启后点击方块/箱子查看最近变更记录 |
| `/co lookup <参数>`（`/co l`） | 查询记录 | 不修改世界，先查后回档 |
| `/co rollback <参数>`（`/co rb`） | 回滚到某时间点之前 | **会改动世界**，务必先用 `lookup` 确认范围 |
| `/co restore <参数>`（`/co rs`） | 恢复被回滚的记录 | 撤销误操作或恢复现场 |
| `/co status` | 查看 CoreProtect 运行状态与配置 | 只读，不修改数据 |
| `/co help` | 查看命令帮助 | — |

常用参数：`u:<玩家名>`（按操作者）、`t:<时间>`（如 `10m`、`2h`、`3d`）、`r:<半径>`（如 `r:20`）、`a:block`/`a:container`。

```text
# 先确认再回档
/co lookup u:Griefer t:2h r:30
/co rollback u:Griefer t:2h r:30

# 误回档后恢复
/co restore u:Griefer t:2h r:30
```

::: warning 回档前先取证
1. 用 `/co lookup` 确认时间、半径与操作者，必要时截图留证。
2. 大范围回档优先询问服主，避免波及正常玩家的建筑或箱子。
3. 回档后可立即用 `/co restore` 反向恢复，但不要把它当作“试错”手段反复操作。
:::

## LibertyBans 1.2.0-M1

封禁、禁言、警告与处罚记录。数据存于 `game-db` 的 `ldmc_libertybans`。

| 命令 | 作用 | 示例 |
| --- | --- | --- |
| `/ban <玩家> [原因]` | 永久封禁 | `/ban Griefer 恶意破坏` |
| `/tempban <玩家> <时长> [原因]` | 临时封禁 | `/tempban Griefer 3d 破坏他人建筑` |
| `/mute <玩家> [原因]` | 禁言 | `/mute Spammer 刷屏` |
| `/tempmute <玩家> <时长> [原因]` | 临时禁言 | `/tempmute Spammer 1h 刷屏` |
| `/warn <玩家> [原因]` | 警告并记录 | `/warn Steve 注意聊天礼仪` |
| `/history <玩家>` | 查看处罚历史 | `/history Griefer` |
| `/unban <玩家>` | 解除封禁 | `/unban Griefer` |
| `/banlist` | 查看当前封禁列表 | — |

时长格式示例：`30m`、`2h`、`7d`。

::: tip 处理建议
- 封禁/禁言原因写明具体行为，便于后续复核与申诉。
- 同玩家多次违规先看 `/history`，再决定是否升级处罚。
- 解除处罚前确认记录与原因，避免误放行。
:::

## InvSee++ 0.31.25

实时查看与编辑在线玩家物品。

```text
# 查看/编辑玩家背包
/invsee <玩家名>

# 查看/编辑玩家末影箱
/endersee <玩家名>
```

::: info 使用边界
- 仅用于**核查与处理欺诈/误丢物品等纠纷**，操作时尽量有其他管理员知晓。
- 修改背包前先确认玩家状态（在线、是否正在交易/移动物品），避免与插件保存冲突。
:::

## InventoryRollbackPlus 1.8.6

玩家背包、末影箱、位置、生命、饥饿与经验的定期备份与恢复（死亡、加入、离开、切换世界时自动备份）。

| 命令 | 作用 |
| --- | --- |
| `/irp restore [玩家名]` | 打开回档菜单，查看并选择备份 |
| `/irp forcebackup <all\|玩家> <玩家名>` | 手动创建备份 |
| `/irp reload` | 重载配置（一般无需管理员执行） |
| `/irp help` | 查看帮助 |

```text
# 为某玩家手动打一个备份点
/irp forcebackup player Steve

# 打开 Steve 的备份列表并按需恢复
/irp restore Steve
```

::: warning 恢复前确认
恢复会覆盖玩家当前物品状态。先让玩家停止交易与丢弃物品，确认备份时间点后再执行；必要时配合 `/invsee` 预先核对。
:::

## Vanish++ 1.2.4

隐身值班，隐身时自动启用无敌、防饥饿、静音容器等保护，可进入旁观模式。

| 命令 | 作用 |
| --- | --- |
| `/v` | 切换隐身状态（默认等级 `1`） |
| `/vrules` | 查看/调整隐身规则 |
| `/vsb` | 切换侧边栏记分板 |

```text
# 开始值班隐身
/v

# 结束值班
/v
```

::: info
- 隐身玩家对普通玩家不可见；拥有 `vanishpp.see` 的管理员可以看到隐身同事。
- 离线玩家再次上线时，请确认隐身状态符合值班预期。
:::

## Maintenance 5.1.1

维护模式：阻止普通玩家进入并显示维护提示，同时更新服务器列表 MOTD。

```text
/maintenance on
/maintenance off
```

::: warning 仅服主/OP 执行
当前 `admin` 组未授予 `maintenance.*` 权限，开关维护模式需由服主通过 OP/RCON 操作。开启前请通过 QQ 群等渠道提前公告。
:::

## GrimAC 2.3.74

反作弊检测与告警。数据存于 `game-db` 的 `ldmc_grimac`。

| 命令 | 作用 |
| --- | --- |
| `/grim alerts` | 开关反作弊告警接收 |
| `/grim verbose` | 开关详细调试输出 |
| `/grimac <子命令>` | 完整命令别名入口 |

::: tip 告警处理
- 收到告警后结合 `/co lookup`、玩家行为与录屏/日志综合判断，避免仅凭单次告警处罚。
- `verbose` 输出量大，仅在排查特定玩家时短时开启，结束后关闭。
- 需要更细的检测数据核对时，交由服主查看后台日志。
:::

## TabTPS 1.4.3

TPS、MSPT、内存与延迟监控；可在 Tab、BossBar、ActionBar 显示。

| 命令 | 作用 | 权限 |
| --- | --- | --- |
| `/tickinfo`（或 `/mspt`） | 查看 TPS、MSPT、CPU、内存 | `tabtps.tps` |
| `/memory`（`/mem`、`/ram`） | 查看 JVM 内存池 | `tabtps.tps` |
| `/ping [玩家名]` | 查看延迟 | `tabtps.ping` / `tabtps.ping.others` |
| `/tabtps toggle tab` | 开关 Tab 列表显示 | 显示配置权限 |
| `/tabtps toggle actionbar` | 开关 ActionBar 显示 | 显示配置权限 |
| `/tabtps toggle bossbar` | 开关 BossBar 显示 | 显示配置权限 |
| `/tabtps reload` | 重载配置 | `tabtps.reload` |

::: info 权限说明
`admin` 组未单独配置 `tabtps.*` 节点。若游戏内无法使用上述命令，请使用 `/lp user <玩家名> permission check tabtps.tps`（**OP/RCON**）确认，或由服主授予相应节点。
:::
