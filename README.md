# CSU Campus · 中南大学六校区

**《湘行》校园漫游游戏与六校区 Blender 三维模型**

[下载《湘行》网页版](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Roam-Web.zip) · [Windows x64 桌面版](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Roam-Windows-x64.exe) · [六校区合并模型](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Campus-All.blend) · [全部下载](https://github.com/caaat18/CSU-Campus/releases/tag/v1.0.0)

## 《湘行》

沿麓山南路骑车，在 A 座坐下一起上课，或和朋友去情人坡等一场晚霞。按 L 可以从步行切换到空中沙盒，点击楼名查看地标介绍。

**网页版**　解压 `Roam-Web.zip`，用桌面 Chrome 或 Edge 打开 `湘行/index.html`。下载完整代码仓库后也可以直接打开 `04-Roam/web/index.html`，无需安装开发工具。

**Windows x64**　运行 `Roam-Windows-x64.exe`。启动器内嵌游戏，使用本机 Edge 或 Chrome 打开独立窗口。两个版本均可离线游玩，需要 WebGL 2。存档保存在本机，版本间不会自动同步。

| 操作 | 按键 | 操作 | 按键 |
| --- | --- | --- | --- |
| 行走、骑行 | WASD | 互动 | E |
| 叫电动车 | G | 切换视角 | V |
| 地图和导航 | M | 天气、时间、画质 | Tab |
| 沙盒飞行和落地 | L | 选择关卡 | P |
| 保存无界面截图 | K | 操作说明 | H |

[完整游玩指南](04-Roam/README.md) · [空中沙盒](04-Roam/tools/sky-guide.md) · [建筑建模记录](04-Roam/模型与资料/院楼与道路.md)

## Blender 模型

[六校区合并模型](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Campus-All.blend) · [六校区光影控制](CSU-2026/README.md) · [潇湘天气专项模型](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Xiaoxiang-2026.blend) · [天气面板说明](Xiaoxiang-2026/README.md)

| 单校区模型 | 单校区模型 |
| --- | --- |
| [岳麓山](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Campus-Yuelu.blend) | [天心](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Campus-Tianxin.blend) |
| [麓南](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Campus-Lunan.blend) | [杏林](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Campus-Xinglin.blend) |
| [潇湘](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Campus-Xiaoxiang.blend) | [开福](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Campus-Kaifu.blend) |

[游戏版潇湘校区](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Roam-Xiaoxiang.blend) 包含《湘行》的院楼、树阵与桥头修订。另可下载 [图书馆模型](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Roam-Library.blend) 和 [室内空间 GLB 压缩包](https://github.com/caaat18/CSU-Campus/releases/download/v1.0.0/Roam-interior-01.zip)。建议用 Blender 4.5 LTS 打开模型。

## 获取可编辑工程

[下载源码 ZIP](https://github.com/caaat18/CSU-Campus/archive/refs/tags/v1.0.0.zip) 并解压，或用 Git 克隆仓库。仓库包含建模和游戏源码、项目说明与可运行的网页游戏。Blender 工程和游戏安装包位于 [Releases](https://github.com/caaat18/CSU-Campus/releases/tag/v1.0.0)。

使用 Python 3.9 或更新版本，在仓库根目录运行以下命令。Windows 可用 `py -3` 代替 `python`。

```sh
# 只还原建模工程
python restore.py --project CSU-2026 Xiaoxiang-2026

# 只还原《湘行》及使用的模型
python restore.py --project 04-Roam

# 还原全部工程并校验
python restore.py
python restore.py --verify-only
```

全部附件合计约 2.58 GB。包含下载缓存与各工程的独立模型副本，建议预留 8 GB 空间。若已手工下载所有附件并保留原名，可运行 `python restore.py --from-dir ../downloads --dest ../CSU-local` 离线还原到新目录。脚本会校验文件并保留本地修改。完成后可清理 `.csucache` 下载缓存。

[SHA-256 校验表](SHA256SUMS.txt) · [还原路径清单](release-manifest.json) · [还原脚本](restore.py)

## 关于项目

个人作品，非校方官方发布。建筑、室内及道路根据公开资料与实景参考制作，包含估算和创作内容，请勿用于实地导航或测绘。私人照片、存档和本机配置未公开。校门题字已包含建模所需的字形数据，重新提取轮廓需另备参考图。

地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。校名、字标及第三方资源的权利归相应权利人。详见[游戏第三方声明](04-Roam/web/NOTICE.txt)。
