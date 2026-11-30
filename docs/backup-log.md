# 备份记录：换关卡之前的那份代码（2026-11-29）

> 用途：把「用 100 关替换 40 关」这件事做在备份上。出问题可以一条命令回到换之前的状态。

## 一句话

2026-11-29 04:30（PST），GitHub 上三个仓库的当前代码全部做了备份：一个分支、一个 tag、一个本地 zip。
之后的新关卡开发在 `fx-100` 分支上进行，这个分支是从备份点拉出来的。

## 备份了什么

备份点是这次替换之前的最后一个提交：

| 项 | 值 |
|---|---|
| 提交 | `34deddbd394b0b7ece539967a7e7477cf3ca0c7e` |
| 说明 | App 图标小样 A/B/C（钞票纹 / 漫画爆炸 / 钞票和锁），绿色调、漫画画法、圆环一上一下扣着，tools/icon-drafts.html |
| 时间 | 2026-11-28 17:3x（提交时间） |
| 备份时间 | 2026-11-29 04:30 PST |

三个发布状态在备份时的提交（推的是各仓库的 `main`）：

| 网站 | 仓库 | 分支 | 备份时的提交 |
|---|---|---|---|
| 测试版 https://kxun505-505.github.io/neon-loops-staging/ | `neon-loops-staging` | `main` | `a43a5cd` |
| 正式版 https://kxun505-505.github.io/neon-heist/ | `neon-heist` | `main` | `5696ccb`（11-25 的旧版） |
| 第三个网址 https://kxun505-505.github.io/neon-loops-cd/ | `neon-loops-cd` | `main` | `49bb5d1` |
| 开发主线 | `neon-heist` | `dev` | `34deddb`（= 备份点） |

## 备份放在哪

1. **远程分支**（主备份，跟着 GitHub 走）
   `origin`（仓库 `neon-heist`）→ `backup/2026-11-29-pre100` = `34deddb`

   ```sh
   git ls-remote --heads origin | grep backup
   # 34deddb...  refs/heads/backup/2026-11-29-pre100
   ```

2. **远程 tag**（防止分支被误删/误推）
   `origin` → `backup-2026-11-29-pre100` = `34deddb`

3. **本地 zip**（不依赖 GitHub，30 MB，228 个文件，只含 git 跟踪的文件）
   `handoff/BACKUP-2026-11-29-pre100.zip`
   `handoff/` 在 `.gitignore` 里，所以这个包不进仓库，只留在这台 Mac 上。

   ```sh
   git archive --format=zip -o handoff/BACKUP-2026-11-29-pre100.zip backup-2026-11-29-pre100
   ```

4. **本地分支**
   `backup/2026-11-29-pre100`（和远程一致）

## 怎么回到备份

全部撤销（工作区会变成备份点，未跟踪的文件不动）：

```sh
cd ~/Desktop/rotate-rings-demo
git fetch origin backup/2026-11-29-pre100
git checkout -B restore-2026-11-29 backup/2026-11-29-pre100
```

只想看某个文件的旧版本：

```sh
git show backup/2026-11-29-pre100:src/levels.js | head -20   # 换之前的 40 关
git diff backup/2026-11-29-pre100 --stat                      # 换了哪些文件
```

zip 恢复（GitHub 不可用时）：

```sh
mkdir -p ~/Desktop/restore && cd ~/Desktop/restore
unzip ~/Desktop/rotate-rings-demo/handoff/BACKUP-2026-11-29-pre100.zip
```

## 备份之后改了什么（都在 `fx-100` 上）

从备份点拉出 `fx-100`，然后：

| 文件 | 改动 |
|---|---|
| `src/levels.js` | 40 关 → **100 关**（gen2 生成，规则见 `docs/level-rules-v2.md`） |
| `src/levels-legacy.js` | 新增：旧的 40 关原文留档，不被 `index.html` 加载 |
| `src/chapters.js` | 第 5 章 `MIDNIGHT RUN`；第 2 章起的占位角色提成公共常量 `PLACEHOLDER_GIRL`，第 3/4/5 章共用（第 20 关之后都是这个占位） |
| `src/core.js` | 凸钉支持自定义末端半径 `k.rad`（炸弹 = 16px），`build()` 把 `rad`/`bomb` 带到碰撞里 |
| `src/main.js` | 新增 `drawBomb()`：炸弹画成带钢箍的红球，和 7px 普通凸钉区分 |
| `src/layout.js` | 新增 `MIN_PX`（参考屏可读性下限 24.5px 环 / 7.0px 管），见文件里的注释 |
| `tools/layout.html` | 尺寸门槛改读 `RRLayout.MIN_PX` |
| `tools/smoke.html` | 章节数从写死 4 改成按 `RRChapters.list.length` 判 |

没有删除任何文件。`src/levels-legacy.js` 是新增，不是替换。

## 为什么备份

- 换关卡会同时动数据、章节、渲染和验收门槛，一旦手感不对，要能整体退回去。
- `34deddb` 是另一个 session 的成果（图标小样、剧情、劫案皮肤），不能被这次的改动冲掉。
- 备份是快进推送，没有 force push，也没有删任何分支。

## 三个网址的用法（这次选的是第二个）

用户 11-29 指定「三个测试链接里用第二个」，即：

**测试版** https://kxun505-505.github.io/neon-loops-staging/ （远程 `staging` → 该仓库 `main`）

用户 11-29 补了一句：「我是要你用第二个测试链接，但是要用最新修改的 ui 和代码。」
所以推上去的是从最新开发线 `34deddb` 拉出来的 `fx-100`，不是 11-28 早上的旧版：

| 提交 | 内容 |
|---|---|
| `55883dc` | 100 关 + 第 5 章 + 炸弹物理 + 验收门槛 + 生成器/文档（= 现在的 staging/main） |
| `10d2171` / `8cd4094` | 上面这条之前的两次分步提交 |

推送记录（都是快进，没有 force push）：

```
staging  a43a5cd..55883dc  fx-100 -> main      # 测试版网站
origin   34deddb..55883dc  fx-100 -> dev       # 开发历史备份
```

正式版（`origin/main`）和第三个网址（`cd/main`）这次不动。
