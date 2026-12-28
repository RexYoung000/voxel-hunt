# QA / 验证记录

日期：2026-12-28（Asia/Shanghai）
环境：本机 Vite 7 dev server；ego-browser Chromium（CDP，隐身上下文）；主机为 Apple Silicon Mac；桌面视口 1440×900 / 1216×534，移动视口 390×844（DPR 2，touch emulation）。

## 自动化覆盖

| 流程 | 结果 |
| --- | --- |
| 首屏载入 → 标题画面（字体、背景、按钮、纪录区） | 通过 |
| 操作指南（标题入口）/ 关闭 → 回到标题 | 通过 |
| 点击「开始狩猎」→ 3.0s 电影镜头 → HUD → WASD 移动 | 通过 |
| W 0.8s 位移 5.4 单位；Shift+W 消耗耐力（100→88） | 通过 |
| 暂停（P）→ 操作指南 → Esc 关闭 → 修改灵敏度 → 继续 | 通过；继续后 HUD 恢复（曾修复 HUD 残留隐藏） |
| 画质按钮 自动/电影/流畅 → 实际分辨率、Bloom、阴影分辨率切换 | 通过（曾因缺少 `.quality-btn` 类导致按钮无效，已修复并回归） |
| 静音切换与持久化 | 通过；AudioContext `ready=true`，场景切换 explore/battle/paused/victory/defeat 无异常 |
| 药剂（生命 60 → 112，药剂 3→2）与翻滚（耐力 -22、无敌帧状态） | 通过 |
| 锁定（Tab / 调试入口）→ 三连轻击 → 满蓄重斩（K 按住 0.95s） | 通过；对 Boss 单轮总伤害正常记录，弱点/会心数字与镜头震动触发 |
| 蓄力处于连段中按住 K | 初测发现不会进入蓄力，已改为恢复可行动后自动起手；后续通过 |
| Boss 阶段、烬角 200→0、失衡 1.55s、两次狂怒、胜利结算 | 通过；阶段徽标、Boss 血条/烬角条同步 |
| 死亡（生命归零）→ 失败页（阶段、削血百分比）→ 石门前重试 | 通过；重试重生点距王庭 29.7 单位，再次接近会重新触发登场演出 |
| 胜利 → 结算数据 → 返回标题 → 刷新页面 | 通过；`localStorage` 保留最佳用时与讨伐次数 |
| 炎晶花拾取（先扣 30 血，拾取后 +28） | 通过 |
| 镜溪古桥行走：站上桥面 y = 21.08（deckY），前进 8.4 单位仍在桥上 | 通过 |
| 触控摇杆移动、触控斩击（合成 PointerEvent） | 通过 |
| 390×844 标题/游戏/战斗布局，横向溢出 `scrollWidth = 390` | 通过；Boss 登场时移动端隐藏 Boss HUD 与 toast |
| 完整战斗脚本：真实 Key 事件（J/K/W），God 模式仅用于隔离防御变量 | Boss 初始 1150 HP 时 34s 击倒（约 23s 进入二阶段，27s 三阶段）；据此把 HP 提高到 1400 |

## 性能

- 1440×900，`auto → high`：约 **110–120 FPS**（自动化 Chromium，48,828 个方块实例 + 全部后期）。
- 1440×900，`auto → performance`：约 120 FPS（1× DPR、无 Bloom、1024 阴影贴图）。
- 390×844 移动端 touch 环境自动选为 `performance`，无横向滚动，HUD 与触控区不重叠。
- 构建产物：JS 约 720 KB（gzip 约 198 KB），CSS 约 53 KB（gzip 12 KB），字体 37 KB，整套 `dist` 小于 1 MB（不含截图）。

## 已修复的问题（按严重度）

1. **命中瞬间全屏黑块（P0）**：`SLASH_FRAG` 中 `pow(edge, 0.65)` 在月牙末端 `sin(π)` 为极小负数时产生 NaN，经半浮点 Bloom 扩散后成片发黑。修复：`pow(max(edge, 0.0), 0.65)`；多次命中回归不再出现。
2. **镜头穿入门柱/石柱/Boss 体内（P0）**：锁定状态下近门战斗，镜头会被门柱或 Boss 躯体填满。修复：沿玩家→镜头射线对世界碰撞体与 Boss 体积做遮挡裁剪，平滑后再裁剪一次，并加入 Boss 登场镜头的宽高比适配。
3. **连段期间按住重击键无效（P1）**：旧逻辑只在“按下瞬间”且状态为空闲时起手。修复：只要重击键仍按住且已恢复可行动，立即进入蓄力。
4. **画质按钮未绑定（P1）**：HTML 按钮缺少 `.quality-btn` 类。修复后 自动/电影/流畅 按钮切换与持久化回归通过。
5. **暂停内打开手册后恢复，HUD 不再出现（P1）**：`resumeGame` 现显式恢复 HUD。
6. **数处过曝**：营火点光、余烬晶体、炎晶花与 Boss 命中闪白在 ACES+Bloom 下过曝；降低发光强度与尺寸，保留可读轮廓。
7. **Esc 与 Pointer Lock 冲突保护**：暂停后 380 ms 内忽略 Esc 恢复，避免浏览器退出指针锁定后立刻被同一按键恢复。
8. **移动端 Boss 登场排版**：竖屏镜头拉远并抬高；登场期间隐藏 Boss HUD 与 toast；已检查 390×844 截图。

## 未在自动化中完全覆盖 / 边界

- 自动化 Chromium 未授予 Pointer Lock，因此“真实鼠标移动 + 左/右键”未作为真实动作测试；键盘 J/K 与按钮/触控等价路径均通过，鼠标事件处理器与指针锁定回退逻辑由代码复核。
- 音频未做人工听感评审；只验证了 AudioContext 就绪、节点创建无异常与场景状态切换。
- 没有做 30 分钟以上的长时间内存泄漏测试；已做多次刷新、重开与重试流程。
- 移动端使用模拟触控指针，不是真机触屏；真实设备性能取决于 GPU，自动画质会降级到 1× DPR 且关闭 Bloom。

## 截图索引

- `docs/screenshots/title.jpg` — 1440×900 标题画面
- `docs/screenshots/boss-intro.jpg` — 王庭 Boss 觉醒镜头（龙骨、符文石柱、巨兽）
- `docs/screenshots/boss-fight.jpg` — 锁定视角下的 Boss 战
- `docs/screenshots/combat.jpg` — 命中、伤害数字与破空斩
- `docs/screenshots/bridge.jpg` — 镜溪古桥与峡谷
- `docs/screenshots/guide.jpg` / `victory.jpg` / `loading.jpg` — 界面
- `docs/screenshots/mobile-title.jpg` / `mobile-game.jpg` — 390×844 触控布局

## 线上验收（GitHub Pages）

- 线上地址：https://rexyoung000.github.io/voxel-hunt/ （HTTPS，HTTP 200）
- 发布方式：`main` 保存源码；`gh-pages` 保存 `dist/` 与 `.nojekyll`；GitHub Pages 选用 legacy build，来源分支 `gh-pages` 根目录。
- 发布后在同一自动化 Chromium 中以 1440×900 重新访问公网地址：
  - 资源均来自 `https://rexyoung000.github.io/voxel-hunt/`；JS 194 KB、CSS 13 KB（网络传输）、Cinzel 26 KB、Oxanium 12 KB，无失败请求；
  - `document.fonts.check` 对 Cinzel 与 Oxanium 均为 true；
  - 标题 → 点击「开始狩猎」→ 3 秒电影镜头 → 游戏内（120 FPS、`quality=high`、AudioContext `ready=true`）全部通过；
  - 暂停 → 继续后 HUD 正常恢复；
  - 公网版本中锁定 Boss，轻击 ×2 + 满蓄重斩造成 140 伤害（最大单次 87），无页面错误；
  - 页面错误 0，`resourcesFailed=[]`。
- 线上验收截图保存在本次自动化任务的临时 `shots/` 目录（不进仓库）；仓库内的 `docs/screenshots/` 为同一构建的本地验收截图，构图一致。
