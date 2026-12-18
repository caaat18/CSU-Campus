坐标为米，场地中心接近 (0,0)，x 右 y 上，z 向上，旋转 a 为弧度，0 朝向当地 -Y。尽量北朝上，若有旋转请写注释说明。build(c) 必填 c.boundary=[(x,y),...] 和 4-8 个 c.camera，列表无需闭合。z=None 表示按照 c.height(x,y) 取地面高度。可直接使用 kit.Batch，兼容原 materials.py 中的名字或 '#rrggbb'，'glass','glass2','glass3','window','window2','window3','mirr' 全部接入夜灯。地标用 kit.Batch 时标记占地 c.reserve，也可在 c.block 上加建。
c.boundary=[(x,y),...]  # 场地外围按真实多边形，可另加 c.islands.append(pts)
c.height=lambda x,y:0.0 # 默认平地，允许连续缓坡函数，主程序随地形铺路、布树。楼栋占地自动整平，建筑以中心为准
c.reserve(x,y,w,d,a=0,z=None) # 阻挡自动植被，生成建筑地基
c.block(name,x,y,w,d,floors,style='stone',a=0,z=None,h=None,roof=None,front=True) # 细节楼，层高 h 默认3.75，宿舍3.3，含独立窗框玻璃空调等，0朝 -y；front=False 省入口，否则入口在 -Y 居中；返回地坪标高 float
style 可选 stone(浅石材), brick(红砖), red(暗红), ivory(米白), modern(蓝玻璃), dorm(宿舍), hospital(医院), lab(实验楼), old(老楼), grey(灰白), site(在建脚手架防护网，塔吊可另加)。roof 默认平顶，也可 'tile' 灰瓦，'red' 红瓦，'flat'
c.road(pts,w=8,kind='road',trees=True,lamps=True,cars=True) # 折线，kind 'road','avenue','path'(园路), 'red'(红跑道)；主程序自动铺装树灯，path/red 默认无车；曲线请自行插值
c.plaza(pts,mat='paving',z=None) # 铺地多边形，z=None 按各点地形，+0.04m
c.lake(pts,z=None) # 水面标高为 z，默认中心地面-0.45
c.tree(x,y,h=8,kind='tree',z=None) # tree,bush,red,pine,willow，手动种植不受限制
c.light(x,y,z=0,power=780) # xyz 绝对位置暖白点光，夜间自动
c.lamp(x,y,z=None,h=6) # 带灯杆
c.track(x,y,a=0,scale=1,z=None) # 400m田径场含足球场，长轴默认Y，占地 100x184，scale 等比
c.court(x,y,a=0,kind='basket',z=None) # 篮球场标准 17x31, tennis 17x35 长轴Y
c.crane(x,y,h=42,a=0,z=None) # 塔吊
c.sign(text,x,y,z,size,a=0,mat='#b82219',depth=.04) # 正立面文字，朝-Y，size=字高，中心锚点
c.camera(name,eye,target,lens=35) # 以4K横构图16:9全幅相机，至少含总览、多个地标视角，首个为默认
c.nature=0.003 # 树丛密度/平方米 默认0.003，与地面类型自动避让
c.forest(pts,density=.012,kind='tree') # 加密树木多边形
c.exclude(pts) # 不种树的多边形
可自设其他细节。有额外需求请发消息，照片速览将放在 CSU-2026/refs/photos 下。所有地面 z=0，广场+0.04，车道+0.065，若需自行处理就避开相同高度。
