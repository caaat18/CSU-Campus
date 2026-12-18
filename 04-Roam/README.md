# 湘行 · 中南大学六校区

[打开网页版](web/index.html)　/　[游玩指南](web/游玩指南.txt)

## 先玩一段

在 Windows 上双击 **湘行.exe**。程序使用本机 Edge 或 Chrome 的独立窗口，游戏内容已内嵌。也可以把 **湘行-网页版.zip** 发给朋友，完整解压后用桌面版 Chrome 或 Edge 打开其中的 index.html。两个版本都可以离线运行，需要支持 WebGL 2 的图形环境。

点击画面锁定鼠标，Esc 释放。按 H 查操作，P 选玩法，M 打开地图，Tab 调画质、时间和天气。G 叫车，E 互动，X 离开室内或退出骑行挑战。按 V 切换视角，K 保存不带界面的 PNG。

- **走进校园**　按 P 选「开放日」。A 座上课，B 座自习，C 座看展，D 座排练。数统院有最短路题，物理学院可调光路，建艺学院能为亭子模型选材。麓南第二教学楼也能进去。图书馆正门朝西。
- **电动车大学**　去麓南升华园找插座。蓝灯亮时可请满电车腾位，绿灯亮时尽快按 E 接线。另一关从三教骑回升华公寓 34 栋，B 响铃，空格刹车。
- **晚风有信**　在 A 座、一食堂等四处与林遥见面。每次作答后自动保存，P 菜单可暂停、继续或从头重玩。三个结局分别记录。解锁双人结局后，可以重温邀约，也可以自由走上情人坡，在长椅边按 E 邀她同坐。独自观景无需先通关。
- **空中沙盒**　按 L 起飞，左键拖动改变朝向，右键平移，滚轮缩放。点击楼体或标记飞近，查看介绍、环绕或落地。点「找楼」按简称和室内名检索，按 B 显隐标记，按 L 返回步行。[查看沙盒说明](tools/sky-guide.md)
- **连骑三校**　从岳麓山南校门出发，在地图里选潇湘校区的图书馆，点「导航」，沿麓山南路进麓南，再从升华园南侧走清水路进潇湘。导航依次指向出口、下个校区和目标，校内转弯自行选择。反向也能走。

进度保存在本机浏览器的 localStorage。重进游戏会回到上次的地点入口，故事选择、已解锁结局、明信片、奖励、天气等保留。计时挑战需重新开始。桌面和网页分别存档，浏览器、入口文件路径、版本或缓存变化时，旧存档可能不会自动带过来。建议用同一个入口继续。

## 建模依据和取舍

[院楼、树阵和道路](模型与资料/院楼与道路.md)附有数统院航拍、物理学院旧照、A 座校方照片和建艺学院入口等资料链接。[图书馆依据](模型与资料/依据.md)记录西入口、讲堂和馆内空间参考。室内活动和故事是为游戏设计的。排练剧情参考了[校团委发布的情人坡草地音乐会报道](https://54sh.csu.edu.cn/info/1093/3300.htm)。

校区之间以麓南为相对坐标基准，外部道路中心线参考 [OpenStreetMap](https://www.openstreetmap.org/copyright) 和 web/geodata 里的本地地理资料。校外两个连接段约 445 米、316 米，两者之间还需穿过麓南。校区地形接缝、桥下弯道和街景经过适配。只有这三个相邻校区支持直接穿行，天心、杏林、开福通过地图切换。模型用来探索和游玩，无法替代实地导航。学校未参与制作。

空中目录覆盖 548 个建筑与景观条目，部分建筑合并为组团，缺乏正式名称的附楼采用描述或编号。密集区域会收起部分标签，可通过目录定位。校外背景体块未逐栋设标记。沙盒独立编写，没有引入其他游戏或第三方沙盘项目的资产。未实测的立面、尺寸与室内布置为近似或创作。[许可与署名](web/NOTICE.txt)

## 工程入口

| 目录 | 内容 |
| --- | --- |
| models | 六个可编辑 Blender 场景。当前潇湘文件已含院楼、树阵与桥头修订 |
| 模型与资料 | 单体图书馆、室内 GLB、建筑依据 |
| src | 游戏代码。links.js 管道路，evening.js 管故事和坡地，rush.js 与 rushSet.js 管车流，wings.js 管新增室内，sky.js 管飞行 |
| web | 可直接运行的离线结果。挑战布景、室内、跨校道路和沙盒在运行时生成 |
| tools | 切片、模型重建、地点索引、游戏编译、窗口启动器与测试脚本 |
| 测试 | 三校连骑复测所需的骑行路线数据 |

### 复现

使用工程副本。只改 JavaScript 时执行 `node tools/build.cjs`，然后重开 web/index.html。开发时在 04-Roam 目录先运行 `npm ci` 安装依赖。测试需要本机 Chrome。

改过 Blender 场景后可按以下顺序重新生成所有运行数据。用 Blender 4.5 和装有 NumPy、OpenCV、Numba 的 Python。打包已包含修订模型，无需重做建筑。要从原始场景重建院楼时，请先按[院楼重建步骤](模型与资料/院楼与道路.md)生成图书馆版基线。

```powershell
blender -b --factory-startup --disable-autoexec --python-exit-code 17 -P tools/extract.py
python tools/district.py
python tools/points.py
blender -b --factory-startup --disable-autoexec --python-exit-code 17 -P tools/sky-extract.py
python tools/sky-index.py
node tools/build.cjs
python tools/arch-verify.py
node tools/circuit.cjs
```

复测三校连骑可运行 `node tools/three-campus.cjs`。默认使用随包的测试路线。修改了麓南网格时，可安装 SciPy 后先运行 `python tools/lunan-route.py` 重新求一条可通行的示例路径。

Windows 桌面版构建脚本为 `tools/windows/build.ps1`，带 `-Trial` 参数可在临时位置试打包。要发布新版本，先在工程副本中另存已有的同名 exe 和压缩包，再依次运行构建脚本和 `python tools/release.py all`。发布工具对每个文件做 CRC 与 SHA-256 校验。
