"""CSU Xiaoxiang | D.  Meter-based reconstruction in the shared C-rotunda frame.

The roof plans are annuli with tangent tails, sampled from the user's aerials.
The two wings have independent radii, junctions, setbacks and beam stations.
The skyline is calibrated against the front view. Structural details visible
in published photographs inform the exterior model, not a measured section.
"""
from math import sin, cos, atan2, hypot, pi, radians, ceil
from random import Random
from kit import Batch, tree
try:
    from materials import PALETTE
except (ImportError,ModuleNotFoundError):
    PALETTE = {}


GROUP = "01 扇形教学楼"
GLASS = ("glass", "glass", "glass3", "window", "glass2", "glass")
ZINC = "d_zinc" if "d_zinc" in PALETTE else "white"
TURF = "d_grass" if "d_grass" in PALETTE else "grass"
SKYGLASS = "skyglass" if "skyglass" in PALETTE else "window3"
rng = Random(19)


def batch(name):
    return Batch(GROUP, "D · " + name)


def steps(a, b, n):
    return [a + (b-a) * i/n for i in range(n+1)]


def pairs(values):
    return zip(values, values[1:])


def quad(b, v, mat, depth=0, edge="steel", soffit="trim"):
    """Upward cap with optional four vertical returns and lower cap."""
    if (v[1][0]-v[0][0])*(v[3][1]-v[0][1]) < (v[1][1]-v[0][1])*(v[3][0]-v[0][0]):
        v = v[::-1]
    b.face(v, mat)
    if depth:
        u = [(x,y,z-depth) for x,y,z in v]
        b.face(u[::-1], soffit)
        for i in range(4):
            b.face([u[i-1], u[i], v[i], v[i-1]], edge)


def curb(b, p, q, w=.16, h=.14, mat="trim"):
    b.beam(p, q, w, h, mat)


def seam(b,p,q):
    # A shallow return and a separate standing seam. The reveal is deliberately
    # wider than the flange to keep the self-shadow visible in the aerials.
    x,y,z = p
    u,v,h = q
    curb(b,(x,y,z+.007),(u,v,h+.007),.097,.021,"#959b9d")
    curb(b,(x,y,z+.055),(u,v,h+.055),.044,.091,"metal")
    curb(b,(x,y,z+.1),(u,v,h+.1),.053,.016,"white")


def guard(b, p, q, h=1.02, dense=False):
    dx,dy,dz = (q[i]-p[i] for i in range(3))
    def at(k,lift):
        return p[0]+k*dx, p[1]+k*dy, p[2]+k*dz+lift
    for level, r in [(h,.032),(.12,.018),(.75,.016)]:
        b.cyl(at(0,level), at(1,level), r, "steel" if level==h else "rail", n=6)
    for k in steps(0,1,max(1,ceil(hypot(dx,dy)/(0.15 if dense else 1.35)))):
        b.beam(at(k,-.025), at(k,h), .031, .036, "rail")


def facade(b, p, q, bot, top, floors=2, mode="grid"):
    """Modular glazing in local coordinates on a straight or short chord face.

    Gridwall, curtain wall, and shaded court windows read differently in light.
    Windows are set back behind applied piers and reveals on both sides.
    """
    x,y = p[:2]
    dx,dy = q[0]-x,q[1]-y
    length = hypot(dx,dy)
    if length < .12 or top-bot<.28:
        return
    cx,cy,a = (x+q[0])*.5, (y+q[1])*.5, atan2(dy,dx)
    ca,sa = cos(a),sin(a)
    curtain = mode=="curtain"
    shutters = mode=="court"
    count = max(1,round(length/(1.31 if curtain else 1.86 if shutters else 2.3)))
    pitch = length/count
    pier = .065 if curtain else .38 if shutters else .28
    pier = min(pier,pitch*.45)
    def bar(u,z,w,deep,h,mat):
        b.box(cx+u*ca, cy+u*sa, z, w,deep,h,mat,a)
    for i in range(count+1):
        u = i*pitch-length*.5
        outside = i in (0,count)
        if outside:
            u += pier*(.25 if i==0 else -.25)
        bar(u,(bot+top)*.5,pier*(.55 if outside else 1),.21 if curtain else .49,
            top-bot,"steel" if curtain else "trim")
    for z0,z1 in pairs(steps(bot,top,floors)):
        dh = z1-z0
        low,high = (.12,.15) if curtain else (.88,.57) if shutters else (.72,.44)
        if low+high > dh*.75:
            low,high = dh*.2,dh*.15
        fm = "dark" if curtain else "wall"
        bar(0,z0+low*.5,length,.14 if curtain else .33,low,fm)
        bar(0,z1-high*.5,length,.16 if curtain else .36,high,fm)
        if not curtain:
            bar(0,z0+low-.075,length,.54,.15,"trim")
        z0,z1 = z0+low,z1-high
        for i in range(count):
            u = (i+.5)*pitch-length*.5
            bar(u,(z0+z1)*.5,pitch-.006,.06,z1-z0,rng.choice(GLASS if not curtain else GLASS[:3]))
            if not curtain and not shutters and pitch>1.5:
                bar(u,(z0+z1)*.5,.075,.15,z1-z0,"steel")
        bar(0,z1-.3*(z1-z0),length,.15,.07,"rail" if curtain else "steel")
        if shutters:
            for j in range(6):
                bar(0,z1-.04-j*.089,length,.13,.056,"dark")


def bamboo(b, x, y, base=.2, high=5.2):
    """Bamboo clumps in the annular court. Taper suggested by finer branchlets."""
    for _ in range(8):
        dx,dy = rng.uniform(-.6,.6),rng.uniform(-.6,.6)
        h = high*rng.uniform(.67,1.13)
        p,q = (x+dx*.45,y+dy*.45,base), (x+dx,y+dy,h+base)
        b.cyl(p,q,.024,"#626c39",n=5)
        for j in range(4):
            t = rng.uniform(.48,1)
            a = rng.uniform(0,2*pi)
            c,s = cos(a),sin(a)
            u,v = x+dx*(.45+.55*t), y+dy*(.45+.55*t)
            z = base+h*t
            for k in (-.24,0,.24):
                tip = (u+.64*c-k*s, v+.64*s+k*c, z+rng.uniform(.06,.48))
                b.face([(u,v,z), (u+.3*c-.098*s,v+.3*s+.098*c, z+.25),tip,
                        (u+.32*c+.083*s,v+.32*s-.083*c,z+.16)],rng.choice(("#618035","#546b2e","#779449")))


class Wing:
    def __init__(self, sign):
        self.sign = sign
        self.east = e = sign>0
        self.name = "东弧" if e else "西弧"
        self.x = 35.8 if e else -42.8
        self.y = -33.55 if e else -55.62
        self.r1,self.r2,self.r3,self.r4 = (22.85,38.82,48.84,66.05) if e else (8.48,19.62,26.46,42.22)
        self.s0 = round(23.35-abs(self.x), 3)
        self.s1 = self.arc(90 if e else 86.25)
        self.wall = self.r4 + (4.02 if e else 4.16)
        self.lawn = self.wall + (11.87 if e else 12.25)
        self.entrance = self.arc(46.65 if e else 23.85)
        self.door_angle = 4.55 if e else 5.35
        self.door = [self.entrance+self.arc(a) for a in (-self.door_angle,self.door_angle)]
        # Gaps in the outer eave in actual plan, not transparent roof textures.
        self.notches = [
            (-1.1, self.arc(7.15), "grove"),
            (self.arc(19.5), self.arc(28.25), "grove"),
            (self.arc(40.5), self.arc(54.3), "gate"),
            (self.arc(65.55), self.arc(73.95), "glass"),
        ] if e else [
            (-5.5,.2,"grove"),
            (self.arc(18.35),self.arc(29.35),"gate"),
            (self.arc(47.7),self.arc(56.7),"grove"),
        ]
        self.rn = self.r4 - 7.85
        self.inner_glass = [(-.9,self.arc(10.85)), (self.arc(68.8),self.arc(78.1))] if e else []
        self.stations = [-12.45,-8.34,-4.17,0] if e else [-19.45,-15.1,-10.8,-6.5,-2.2,1.7]
        self.stations += [self.arc(a) for a in (
            [2.95,7.05,11.43,15.64,19.74,23.88,28.02,32.15,36.3,40.46,44.56,48.65,
             52.76,56.86,60.98,65.16,69.44,73.53,77.77,81.81,85.91,90]
            if e else [5.0,9.52,14.12,18.75,23.3,27.97,32.8,37.58,42.26,46.93,
                 51.58,56.1,60.76,65.43,70.1,74.75,79.45,83.2,86.25])]
        self.stations = [v for v in self.stations if self.s0-.001<=v<=self.s1+.001]
        # The last module of the west fan is truncated by the straight back wall.
        self.bays = ([self.s0,-6.2,0] + [self.arc(a) for a in
            (2.95,7.05,11.43,15.64,19.74,23.88,28.02,32.15,36.3,40.46,44.56,
             48.65,52.76,56.86,60.98,65.16,69.44,73.53,77.77,81.81,85.91,90)]
            if e else [self.s0,-13.1,-6.6,0] + [self.arc(a) for a in
            (9.7,19.1,28.5,37.91,47.28,56.68,66.04,75.41,84.77,86.25)])

    def arc(self, deg):
        return radians(deg)*self.r4

    def point(self, s, r, z):
        a = max(s/self.r4,0)
        return (self.x + self.sign*(r*sin(a)+min(s,0)), self.y-r*cos(a), z)

    def rect(self,b,s,t,r,u,z,mat,depth=0,edge="steel"):
        quad(b,[self.point(v,w,z(w) if callable(z) else z) for v,w in
                ((s,r),(t,r),(t,u),(s,u))],mat,depth,edge)

    def elev(self,r):
        # Both roofs continue the pitch of the central lecture hall.
        return 7.04 + (self.r4-r)*(.216 if self.east else .218)

    def label(self,caption):
        return batch(self.name+" · "+caption)

    def roof(self, inner):
        start,end = (self.r1,self.r2) if inner else (self.r3,self.r4)
        b = self.label(("内" if inner else "外")+"坡屋面与立边")
        lights = self.inner_glass if inner else [(s,t) for s,t,k in self.notches if k=="glass"]
        gaps = [] if inner else self.notches
        z,p = self.elev,self.point
        boundaries = sorted(set([self.s0,0,self.s1]+[q for a,c,k in gaps for q in (a,c)]
                                +[q for a,c in lights for q in (a,c)]))
        for low, high in pairs(boundaries):
            mid = (low+high)*.5
            is_light = any(s<mid<t for s,t in lights)
            is_cut = any(s<mid<t for s,t,k in gaps)
            ext = end-(6.9 if inner else 7.85) if is_light or is_cut else end
            pitch = .5 if inner else .56
            n = max(1,round((high-low)*(1 if mid<0 else end/self.r4)/pitch))
            ring = steps(low,high,n)
            for s,t in pairs(ring):
                self.rect(b,s,t,start,ext,z,ZINC,.27,"steel")
                for r in (start,ext):
                    curb(b,p(s,r,z(r)-.095),p(t,r,z(r)-.095),.096,.18,"metal")
                    curb(b,p(s,r,z(r)-.294),p(t,r,z(r)-.294),.129,.185,"rail")
                    curb(b,p(s,r,z(r)-.417),p(t,r,z(r)-.417),.105,.102,"dark")
            for s in ring[:-1]:
                seam(b,p(s,start,z(start)),p(s,ext,z(ext)))
            for s in (low,high):
                curb(b,p(s,start,z(start)-.16),p(s,ext,z(ext)-.16),.09,.32,"metal")
            is_gate = not inner and any(l<mid<u and k=="gate" for l,u,k in gaps)
            if is_light or is_gate:
                # Square glazing grid over selected notches and short passages.
                finish = ext + (4.73 if self.east else 2.41) if is_gate else end + (2.28 if inner else 1.05)
                nr = max(2,round((high-low)*(1 if mid<0 else end/self.r4)/1.45))
                for a,c in pairs(steps(low,high,nr)):
                    self.rect(b,a,c,ext,finish,z,rng.choice(("glass3","glass","window3","window")), .12,"rail")
                    for r in steps(ext,finish,6):
                        curb(b,p(a,r,z(r)+.016),p(c,r,z(r)+.016),.052,.074,"rail")
                    curb(b,p(a,finish,z(finish)-.145),p(c,finish,z(finish)-.145),.14,.21,"dark")
                for a in steps(low,high,nr):
                    curb(b,p(a,ext,z(ext)+.035),p(a,finish,z(finish)+.035),.067,.084,"steel")
                if inner:
                    # A narrower, recessed glazed strip crosses the open court.
                    recess=lambda r:z(r)-.49
                    for a,c in pairs(steps(low+2.65,high-2.65,nr-1)):
                        self.rect(b,a,c,finish,self.r3,recess,SKYGLASS,.105,"rail")
                        for r in steps(finish,self.r3,6):
                            curb(b,p(a,r,recess(r)+.021),p(c,r,recess(r)+.021),.049,.046,"steel")
                        curb(b,p(a,finish,recess(finish)+.026),p(a,self.r3,recess(self.r3)+.026),.073,.08,"rail")
                    curb(b,p(low+2.4,finish,z(finish)-.34),p(high-2.4,finish,z(finish)-.34),.16,.43,"rail")
        b.finish()

    def walls(self):
        b = self.label("弧面列窗与百叶")
        p,z = self.point,self.elev
        for r,n,mode in ((self.r1+.65,3,"grid"),(self.r2-.63,3,"court"),
                         (self.r3+.65,2,"grid")):
            for start,end in pairs(self.bays):
                if end-start<.3:
                    continue
                facade(b,p(start,r,0),p(end,r,0),1.04,z(r)-.24,n,mode)
        # Projecting classroom blocks step back around planted recesses.
        stops=sorted(set(self.stations+[self.s0,0,self.s1]+[v for l,u,k in self.notches for v in (l,u)]))
        for s,t in pairs(stops):
            mid=(s+t)*.5
            k=next((k for l,u,k in self.notches if l<mid<u),None)
            radius = self.rn-.5 if k else self.r4-1.13
            if t-s>.11:
                facade(b,p(s,radius,0),p(t,radius,0),1.03,z(radius)-.23,
                       1 if k=="gate" or not k else 2, "curtain" if k=="gate" else "court")
            for r0,r1 in ((self.r1+.45,self.r2-.4),(self.r3+.43,radius+.14)):
                self.rect(b,s,t,r0,r1,1.16,"concrete",1.18,"stone")
        for low,high,kind in self.notches:
            for s in (low,high):
                self.side(b,s,self.rn-.45,self.r4-1.03,1)
                curb(b,p(s,self.rn,z(self.rn)-.32),p(s,self.r4,z(self.r4)-.32),.24,.32,"wall")
        for s in (self.s0,self.s1):
            self.side(b,s,self.r1+.1,self.r2-.1,3)
            self.side(b,s,self.r3+.15,self.r4-.65,2)
        b.finish()

    def side(self,b,s,r0,r1,floors):
        for lo,hi in pairs(steps(r0,r1,max(1,round((r1-r0)/3.58)))):
            p,q = self.point(s,lo,0),self.point(s,hi,0)
            top=self.elev(hi)-.25
            facade(b,p,q,1.055,top,floors)
            dh=(self.elev(lo)-self.elev(hi))*.5
            curb(b,(*p[:2],top+dh-.11),(*q[:2],top+dh-.11),.29,2*dh+.22,"stone")

    def court(self):
        b = self.label("放射梁与竹庭")
        p,z = self.point,self.elev
        a,c=self.r2,self.r3
        for s,t in pairs(self.bays):
            self.rect(b,s,t,a-1,c+1,1.115,"paving",1.13,"concrete")
            self.rect(b,s,t,a+.72,c-.66,1.128,"tile")
            self.rect(b,s,t,a+.76,a+(2.7 if self.east else 2.13),1.25,"park",.13,"wall")
            curb(b,p(s,a+2.4,1.37),p(t,a+2.4,1.37),.39,.36,"stone")
            curb(b,p(s,a+2.4,1.57),p(t,a+2.4,1.57),.49,.095,"wood")
            if rng.random()<.7:
                q=p((s+t)*.5,a+1.47,1.26)
                bamboo(b,*q, high=rng.uniform(4.4,7.2))
            if rng.random()<.46 and s>0:
                f=p((s+t)*.5,c-1.82,1.13)
                tree(f[0],f[1],rng.uniform(4.8,7.3),z=f[2])
        for s in self.bays:
            p1,p2 = p(s,a-.51,z(a-.51)-.62),p(s,c+.49,z(c+.49)-.62)
            curb(b,p1,p2,.303,.66,"wall")
            curb(b,(p1[0],p1[1],p1[2]+.34),(p2[0],p2[1],p2[2]+.34),.326,.071,"ivory")
            for r in (a-.33,c-.24):
                x,y,h = p(s,r,z(r)-.45)
                b.box(x,y,(h+1.08)*.5,.52,.57,h-1.08,"wall",self.sign*max(0,s/self.r4))
                b.box(x,y,1.29,.64,.67,.36,"stone",self.sign*max(0,s/self.r4))
                for level in (5.28,9.21):
                    b.box(x,y,level,.587,.63,.16,"trim",self.sign*max(0,s/self.r4))
        # Fascia and downpipes on the gallery reinforce the arc at oblique angles.
        for s,t in pairs(self.bays):
            for level in (5.41,9.33):
                curb(b,p(s,a-.21,level),p(t,a-.21,level),.45,.25,"trim")
                curb(b,p(s,a-.21,level-.16),p(t,a-.21,level-.16),.49,.066,"rail")
        for s in self.bays[::4]:
            b.cyl(p(s,a+.031,1.13),p(s,a+.031,z(a)-.43),.07,"rail",n=8)
        for s in ([self.s0+2.1,self.arc(72)] if self.east else [self.s0+5]):
            v0,v1=s-1.85,s+1.85
            self.rect(b,v0,v1,a-.1,c+.1,5.37,"paving",.6,"wall")
            for v in (v0,v1):
                guard(b,p(v,a,5.38),p(v,c,5.38))
        b.finish()

    def edge(self):
        """Wall, splayed parapets, outer colonnade and entrance cut."""
        b=self.label("扶壁与退台")
        p,z,wall=self.point,self.elev,self.wall
        stops=sorted(set(self.stations + self.door+[self.s0,self.s1,0]))
        for s,t in pairs(stops):
            if self.door[0]<(s+t)*.5<self.door[1]:
                continue
            cap=6.155
            for r,w,level,h,mat in [(wall,.38,3.08,6.14,"wall"), (wall,.43,cap,.09,"trim"),
                                    (wall+.13,.21,4.26,.145,"stone"),(wall-.36,.48,5.86,.43,"concrete")]:
                curb(b,p(s,r,level),p(t,r,level),w,h,mat)
            self.rect(b,s,t,self.rn-.6,wall,1.08,"paving",1.1,"stone")
        posts=sorted(set(self.stations+self.door+[self.s0,self.s1]))
        for s in posts:
            if self.door[0]<s<self.door[1]:
                continue
            if min(abs(s-q) for q in self.door)<1.21 and s not in self.door:
                continue
            x,y,_=p(s,wall+.03,0)
            a=self.sign*max(s/self.r4,0)
            b.box(x,y,3.08,.485,1.18,6.2,"trim",a)
            b.box(x,y,6.2,.52,1.2,.078,"metal",a)
            cut=next((k for l,u,k in self.notches if l+.2<s<u-.2),None)
            if not cut or cut=="glass":
                h=self.r4-1.36
                curb(b,p(s,h,z(h)-.56),p(s,wall,5.88),.32,.52,"trim")
                curb(b,p(s,h,z(h)-.27),p(s,wall,6.15),.34,.065,"metal")
        for low,high,kind in self.notches:
            if kind!="grove":
                continue
            for s,t in pairs(steps(low,high,6)):
                self.rect(b,s,t,self.rn+1.3,wall-1.28,1.38,"park",.34,"stone")
            for j in range(5):
                pos=p(rng.uniform(low+.6,high-.6),rng.uniform(self.rn+2,wall-1.9),1.38)
                tree(*pos[:2],rng.uniform(1.03,2.05),"bush",z=pos[2])
            pos=p((low+high)*.5,self.rn+4.4,1.38)
            tree(*pos[:2],rng.uniform(6.6,8.3),z=pos[2])
        b.finish()

    def landscape(self):
        b=self.label("覆土斜坡与滨水步道")
        p,W,L=self.point,self.wall,self.lawn
        # Grass stops just under the wall coping. The path stays level with the bridge.
        nodes=sorted(set([self.s0,0,self.s1]+self.door))
        for l,u in pairs(nodes):
            gate=l>=self.door[0]-.01 and u<=self.door[1]+.01
            for s,t in pairs(steps(l,u,max(1,round((u-l)*1.25)))):
                if not gate:
                    self.rect(b,s,t,W-.03,L+.04,lambda r: .055+(L-r)/(L-W)*4.11,TURF)
                self.rect(b,s,t,L,L+3.86,.061,"paving",.1,"stone")
                for r in (L,L+3.86):
                    curb(b,p(s,r,.058),p(t,r,.058),.16,.083,"concrete")
                curb(b,p(s,L+.11,.063),p(s,L+3.76,.063),.019,.006,"stone")
                curb(b,p(s,L+1.93,.063),p(t,L+1.93,.063),.016,.005,"stone")
        for s in [self.s0,self.s1]+self.door:
            # End banks are faced with tapered walls and projecting stone caps.
            a,c,d,e = (p(s,W,4.46),p(s,L,.27),p(s,L,-.04),p(s,W,-.04))
            b.face([e,d,c,a],"concrete")
            a2 = self.sign*max(0,s/self.r4)
            for k in (-.14,.14):
                b.face([(x+k*cos(a2),y+k*sin(a2),z) for x,y,z in (a,c,d,e)],"wall")
            curb(b,a,c,.37,.14,"trim")
        # Ground lights along the path and discreet rain inlets.
        for s in steps(self.s0+5,self.s1-2,5 if self.east else 4):
            x,y,_=p(s,L-.45,0)
            b.cyl((x,y,.15),(x,y,4.98),.058,"ivory",n=9)
            b.cyl((x,y,.16),(x,y,.51),.105,"steel",n=10)
            curb(b,(x,y,4.88),p(s,L+.33,5.03),.102,.122,"white")
            b.box(*p(s,L+.47,5.02),.21,.51,.126,"metal",self.sign*max(0,s/self.r4))
            b.box(*p(s,L+.47,4.951),.21,.508,.041,"glow_street",self.sign*max(0,s/self.r4))
            import lamps
            lamps.point('D座 · 弧形环路',p(s,L+.47,4.83),259,.149)
            b.box(*p(s,L+3.53,.073),.68,.29,.024,"rail",self.sign*max(0,s/self.r4))
        self.portal(b)
        b.finish()

    def portal(self,b):
        p=self.point
        v,w=self.door
        rn=self.rn-.31
        mid=self.entrance
        a=mid/self.r4*self.sign
        base=self.wall+.2
        for s,t in pairs(steps(v,w,5)):
            self.rect(b,s,t,rn,base,1.17,"paving",1.18,"stone")
            self.rect(b,s,t,base,self.lawn,.068,"tile",.1,"stone")
            for r in steps(base+3.07,self.lawn-.34,7):
                curb(b,p(s,r,.072),p(t,r,.072),.025,.008,"stone")
        for s in (v,w):
            curb(b,p(s,rn,3.68),p(s,base,3.68),.29,5.1,"stone")
            curb(b,p(s,rn,6.29),p(s,base,6.29),.37,.16,"trim")
        # Set the flights entirely outside the wall to avoid a solid infill.
        for i in range(8):
            r=base+(7-i)*.361
            h=.07+(i+1)*.1375
            for s,t in pairs(steps(v,w,4)):
                self.rect(b,s,t,r,r+.369,h,"paving",h+.018,"stone")
                curb(b,p(s,r+.345,h),p(t,r+.345,h),.047,.028,"trim")
        for sg in (-1,1):
            s=mid+sg*((w-v)*.5-.8)
            for r,h in ((base-.62,1.2),(base+3,.09)):
                u=p(s,r,h+.31)
                b.box(*u,.97,1.69,.63,"stone",a)
                b.box(*p(s,r,h+.67),1.01,1.79,.16,"trim",a)
                b.box(*p(s,r,h+.805),.84,1.57,.23,"hedge",a)
                for j in (-.55,.11,.6):
                    tx,ty,tz=p(s,r+j,h+.81)
                    tree(tx,ty,rng.uniform(.37,.67),"bush",z=tz)
            k=s-sg*.69
            guard(b,p(k,base,1.18),p(k,base+2.98,.08))
            guard(b,p(k,base-2.7,1.18),p(k,base,1.18))
            # A slim canopy pier and deep jamb flank the entrance.
            for dr in (1.28,3.8):
                level=self.elev(self.rn+dr)-.27
                b.box(*p(s,self.rn+dr,(level+1.1)*.5),.19,.22,level-1.1,"rail",a)
        # A mature tree in the east entrance grows through the larger opening.
        if self.east:
            tx,ty,tz=p(mid+2.2,self.r4-.2,1.17)
            b.box(tx,ty,tz+.15,3.36,3.1,.32,"stone",a)
            b.box(tx,ty,tz+.325,3.08,2.82,.04,"park",a)
            tree(tx,ty,10.77,z=tz+.33)
            for ds,dr,h in ((29.59,6.71,10.61),(31.18,7.26,8.22)):
                tx,ty,tz=p(self.arc(ds),self.wall+dr,4.11*(1-dr/(self.lawn-self.wall)))
                tree(tx,ty,h,z=tz)
        else:
            tx,ty,tz=p(mid-1.25,self.r4-2.7,1.18)
            tree(tx,ty,4.25,z=tz)

    def build(self):
        self.roof(True)
        self.roof(False)
        self.walls()
        self.court()
        self.edge()
        self.landscape()


def spine():
    b=batch("中轴阶梯教室 · 折坡顶与三道天窗")
    # Survey stations from image 07. Opaque panels alternate with gridded glazing.
    spans=[(-36.25,19.56),(-53.28,17.05),(-65.86,14.25),
           (-77.37,12.38),(-85.42,10.44),(-98.45,7.55),(-103.26,6.37)]
    for i,((y,z),(v,h)) in enumerate(pairs(spans)):
        glass=bool(i%2)
        pitch=12 if glass else 34
        xs=steps(-8.2,8.2,pitch)
        for x,u in pairs(xs):
            quad(b,[(x,y,z),(u,y,z),(u,v,h),(x,v,h)],
                 rng.choice(("glass","glass","window","glass3")) if glass else ZINC,
                 .17 if glass else .28,"metal")
        for x in xs:
            if glass:
                curb(b,(x,y,z+.018),(x,v,h+.018),.062,.076,"rail")
            else:
                seam(b,(x,y,z),(x,v,h))
        if glass:
            for t in steps(0,1,round((y-v)/1.47)):
                yy,zz=y+(v-y)*t,z+(h-z)*t+.036
                curb(b,(-8.2,yy,zz),(8.2,yy,zz),.066,.063,"steel")
        for j in (-1,1):
            x=8.175*j
            curb(b,(x,y,z-.099),(x,v,h-.099),.14,.266,"metal")
            curb(b,(x,y,z-.287),(x,v,h-.287),.155,.155,"rail")
            for (yy,zz),(vv,hh) in pairs(list(zip(steps(y,v,4),steps(z,h,4)))):
                x=j*7.76
                visible=min(hh-.22,14.12)
                facade(b,(x,yy),(x,vv),1.1,visible,max(1,round(visible/5)),"curtain")
                curb(b,(x,yy,zz-.75),(x,vv,hh-.75),.34,1.18,"wall")
                b.box(x,yy,zz*.5,.44,.42,zz-.4,"wall")
        b.box(0,(y+v)*.5,.534,15.65,y-v,1.17,"stone")
    # Two continuous horizontal joints make the low south facade legible from the bridge.
    b.box(0,-103.16,3.06,16.38,.43,6.18,"wall")
    b.box(0,-103.2,6.12,16.42,.45,.22,"metal")
    for x in (-8.04,-4,0,4,8.04):
        b.box(x,-103.45,4.98,.27,.29,2.32,"stone")
        b.box(x,-103.49,6.1,.31,.36,.083,"trim")
    b.box(0,-103.39,4.14,16.35,.12,.13,"concrete")
    facade(b,(-7.7,-36.43),(7.7,-36.43),1.08,19.22,4)
    for sg in (-1,1):
        x=sg*7.804
        b.face([(x,-36.25,13.62),(x,-36.25,19.29),(x,-53.28,16.77),
                (x,-65.86,13.97),(x,-65.86,13.62)],"stone")
        for y,z in spans[:3]:
            b.box(x,y,z-.41,.28,.14,.35,"rail")
    b.finish()

    b=batch("南入口 · 台阶与中轴草坡")
    quad(b,[(-8.13,-103.35,4.02),(8.13,-103.35,4.02),
            (8.13,-113.92,.066),(-8.13,-113.92,.066)],TURF)
    for j in (-1,1):
        x=j*8.19
        b.face([(x,-103.37,4.04),(x,-113.92,.065),(x,-103.37,.066)],"concrete")
        curb(b,(x,-103.37,4.22),(x,-113.92,.25),.31,.16,"trim")
        center=j*15.77
        b.box(center,-73.56,.515,15.04,58.86,1.12,"paving")
        b.box(center,-108.36,.015,14.94,10.94,.11,"paving")
        for k in range(7):
            top=.067+(k+1)*.144
            b.box(center,-105.27+k*.345,(top-.03)/2,5.35,.354,top+.03,"tile")
            b.box(center,-105.42+k*.345,top,5.36,.046,.027,"trim")
        for side in (-1,1):
            # Tapered cheek walls, step planters and metal handrails.
            x=center+side*2.69
            guard(b,(x,-105.55,.07),(x,-103.15,1.1),dense=True)
            guard(b,(x,-103.15,1.1),(x,-99.2,1.1),dense=True)
            xx=center+side*3.86
            for k in range(3):
                yy=-106.02+2.23*k
                z=.68+.43*k
                b.box(xx,yy,z*.5,1.87,2.21,z,"stone")
                b.box(xx,yy,z+.085,1.96,2.26,.17,"trim")
                b.box(xx,yy,z+.24,1.66,2.057,.19,"hedge")
                for dy in (-.69,.08,.71):
                    tree(xx,yy+dy,rng.uniform(.4,.81),"bush",z+.31)
            xx=center+side*6.1
            quad(b,[(xx-1.24,-103.05,1.09),(xx+1.24,-103.05,1.09),
                    (xx+1.24,-110.64,.07),(xx-1.24,-110.64,.07)],"paving",.22,"wall")
            for dx in (-1.22,1.22):
                guard(b,(xx+dx,-110.64,.08),(xx+dx,-103.05,1.09))
        for yy in (-90.35,-80.1,-44.8):
            tx=center+rng.choice((-1,1))*4
            b.box(tx,yy,1.216,3.6,3.64,.42,"wall")
            b.box(tx,yy,1.46,3.41,3.44,.07,"park")
            tree(tx,yy,rng.uniform(5,8.2),z=1.49)
    tree(11.35,-101.28,12.52,z=1.07)
    tree(10.53,-94.1,10.3,z=1.07)
    for k in range(10):
        tx,ty=-5.17+k*.52,-104.16+rng.uniform(-.42,.42)
        tree(tx,ty,rng.uniform(.56,1.08),"azalea",.066+4.02*(ty+113.92)/10.57)
    tree(-22.28,-88.79,7.9,z=1.07)
    # Short transitions join the two differing lawn radii to the bridge.
    for x,u,y,v in ((-23.35,-7.84,-115.35,-115.79),(-7.84,7.84,-115.79,-115.79),
                    (7.84,23.35,-115.79,-117.42)):
        quad(b,[(x,y-1.93,.0635),(u,v-1.93,.0635),(u,v+1.93,.0635),(x,y+1.93,.0635)],
             "paving",.095,"stone")
        b.box((x+u)*.5,(-113.7+(y+v)*.5+1.93)*.5,.004,u-x,2.1,.083,"paving")
        for i in range(10):
            k=i/10
            b.box(x+(u-x)*k,y+(v-y)*k,.066,.026,3.83,.009,"stone")
        for off in (-1.93,0,1.93):
            curb(b,(x,y+off,.062),(u,v+off,.062),.087,.023,"concrete")
    b.finish()


def bridges():
    b=batch("悬挑玻璃廊桥与塔楼")
    for x in (15.8,-16.6):
        sg=1 if x>0 else -1
        end=-90.1 if sg>0 else -89.85
        begin=-8.35
        cy=(begin+end)*.5
        length=begin-end
        # Level 3 is tied into the C block on its south edge.
        for z,h,w,mat in ((8.33,.54,3.58,"wall"),(8.56,.16,3.66,"metal"),
                          (12.41,.38,3.57,"steel"),(12.62,.09,3.66,"stone"),
                          (12.68,.08,3.22,"roof")):
            b.box(x,cy,z,w,length,h,mat)
        for j in (-1,1):
            xx=x+j*1.642
            facade(b,(xx,end),(xx,begin),8.55,12.38,1,"curtain")
            b.box(x+1.72*j,cy,12.81,.14,length,.48,"wall")
            b.box(x+1.72*j,cy,13.075,.21,length,.073,"metal")
            b.box(x+j*1.73,cy,8.52,.09,length,.076,"rail")
            for y in steps(end+1.86,begin-1.36,17):
                b.box(x+j*1.694,y,10.49,.179,.111,3.95,"dark")
                b.box(x+j*1.719,y,12.31,.267,.145,.083,"steel")
        facade(b,(x-1.65,end),(x+1.65,end),8.56,12.46,1,"curtain")
        b.box(x,end,12.91,3.64,.26,.72,"trim")
        # Subtle stainless steel stanchions and shoes under the deep overhang.
        for y in (-86.56,-76.4,-56.9,-44.25,-23.6,-13.2):
            for dx in (-1.31,1.31):
                xx=x+dx
                b.cyl((xx,y,.05),(xx,y,8.18),.157,"metal",n=12)
                b.cyl((xx,y,.035),(xx,y,.64),.24,"stone",n=12)
                b.cyl((xx,y,7.88),(xx,y,8.08),.233,"rail",n=12)
        for y in (-32.42,-67.92):
            xx=x-sg*2.84
            b.box(xx,y,8.792,4.43,6.24,17.59,"stone")
            b.box(xx,y,17.59,4.62,6.45,.28,"wall")
            b.box(xx,y,17.74,4.13,6.04,.11,"roof")
            for dx in (-2.21,2.21):
                b.box(xx+dx,y,17.97,.17,6.29,.56,"trim")
            for dy in (-3.1,3.1):
                b.box(xx,y+dy,17.97,4.57,.19,.56,"trim")
            facade(b,(xx-1.64,y-3.2),(xx+1.64,y-3.2),.32,17.47,5,"curtain")
            for dx in (-1.72,1.72):
                b.box(xx+dx,y-3.26,8.99,.18,.27,17.06,"trim")
            for dx in (-2.215,2.215):
                for z in (4.44,8.61,12.8,17.11):
                    b.box(xx+dx,y,z,.046,6.217,.052,"rail")
            for dx in (-1.51,1.51):
                b.box(xx+dx,y,17.894,.114,5.59,.193,"rail")
            b.box(xx-.78,y+1.39,17.899,1.09,1.82,.212,"stone")
            b.box(xx-.78,y+1.39,18.018,.979,1.72,.057,"tin")
        # Open terrace one level lower. Its cross links stop at the actual wing facades.
        b.box(x,-57.61,4.18,3.54,60.58,.57,"wall")
        for dx in (-1.68,1.68):
            guard(b,(x+dx,-87.83,4.5),(x+dx,-27.43,4.5))
        for y in ((-83.23,-72.8,-61.28,-45.1,-31.6) if sg>0 else (-83.22,-71.24,-57.51,-39.62)):
            left=sg*7.74
            right=sg*(23.56 if (sg>0 or y<-55) else 17.76)
            cx=(left+right)*.5
            b.box(cx,y,4.22,abs(right-left),3.15,.58,"trim")
            for dy in (-1.51,1.51):
                guard(b,(left,y+dy,4.51),(right,y+dy,4.51))
        for y in ((-71.,-48.) if sg>0 else (-64.1,-45.1)):
            b.box(sg*11.43,y,8.36,7.34,2.7,.48,"wall")
            for dy in (-1.3,1.3):
                guard(b,(sg*7.76,y+dy,8.62),(sg*15.,y+dy,8.62))
    # North lobby sits between the two wings, slightly recessed from the C rotunda.
    b.box(0,-30.93,6.45,25.42,10.45,12.98,"wall")
    b.box(0,-30.93,12.95,26.06,10.82,.35,"trim")
    b.box(0,-30.93,13.15,25.34,10.19,.1,"roof")
    for y in (-25.71,-36.13):
        b.box(0,y,13.43,25.91,.22,.72,"concrete")
    facade(b,(-10.85,-25.56),(10.85,-25.56),.34,12.66,3,"curtain")
    b.box(0,-20.04,.108,25.3,11.36,.234,"paving")
    for x in (-10.62,10.62):
        b.box(x,-20.1,.49,1.61,9.15,.56,"stone")
        b.box(x,-20.1,.86,1.37,8.88,.31,"hedge")
    b.finish()


def service():
    b=batch("背立面与内院配楼")
    for x,y,w,d,h in ((29.91,-44.15,12.88,21.43,13.26),(-40.22,-60.29,33.72,8.8,12.24)):
        b.box(x,y,h*.5,w,d,h,"wall")
        b.box(x,y,h,w+.38,d+.38,.32,"trim")
        b.box(x,y,h+.17,w,d,.08,"gravel")
        for dx in (-w*.5,w*.5):
            b.box(x+dx,y,h+.39,.22,d,.56,"stone")
        for dy in (-d*.5,d*.5):
            b.box(x,y+dy,h+.39,w,.22,.56,"stone")
        for i in (-1,1):
            dx=i*(w*.5+.18)
            facade(b,(x+dx,y-d*.45),(x+dx,y+d*.45),.17,h-.25,3)
        facade(b,(x-w*.48,y+d*.5+.18),(x+w*.48,y+d*.5+.18),.17,h-.25,3)
        for j in range(2):
            b.box(x-w*.33+j*1.84,y+1,h+.57,1.46,2.24,.77,"steel")
            for off in (-.61,.61):
                v=x-w*.33+j*1.84
                b.cyl((v,y+1+off,h+.93),(v,y+1+off,h+1.02),.427,"rail",n=12)
    # Back wall of the shorter western wing. The end steps up above the roof line.
    b.box(-72.27,-56.04,7.02,30.32,.64,14.08,"stone")
    b.box(-83.04,-56.18,8.43,8.83,1.04,16.9,"wall")
    b.box(-83.04,-56.18,16.9,8.95,1.17,.16,"metal")
    b.box(-78.11,-56.25,12.04,1.61,.96,4.02,"glass3")
    facade(b,(-78.8,-55.62),(-23.32,-55.62),.28,12.34,3)
    # Bridge between the central C hall and the eastern garden wing, visible in 01 and 07.
    b.box(35.16,-21.15,4.18,2.56,25.87,.51,"wall")
    for dx in (-1.18,1.18):
        guard(b,(35.16+dx,-33.43,4.45),(35.16+dx,-8.47,4.45))
    for y in (-13.26,-26.87):
        b.box(35.16,y,2.04,.44,.57,4.03,"wall")
    b.finish()


def yards():
    b=batch("后庭 · 树阵与砖铺小径")
    # Perpendicular bands on the east and a rectilinear mosaic on the broad west court.
    for sign in (-1,1):
        x0,x1=(17.9,111.2) if sign>0 else (-99.9,-18.44)
        b.box((x0+x1)*.5,-17.81,.014,x1-x0,3.01,.065,"paving")
        for u in steps(x0+3,x1-3,max(1,round((x1-x0)/6.4))):
            if abs(u-35.16)>2.64:
                tree(u,-13.25+rng.uniform(-.7,.7),rng.uniform(4.5,7.19))
    for i in range(8):
        x=39.06+5.18*i
        b.box(x,-26.41,.063,4.45,9.52,.164,"park")
        b.box(x+2.55,-26.4,.031,.65,10.41,.1,"paving")
        tree(x+rng.uniform(-.72,.69),-23.28,rng.uniform(3.44,5.21))
        tree(x+rng.uniform(-.68,.68),-28.8,rng.uniform(3.81,5.89))
    b.box(60.32,-32.63,.02,85.27,2.38,.062,"plaza")
    b.box(89.03,-26.4,.061,21.84,12.56,.16,"brick")
    for i in range(3):
        b.box(89.1,-22.32-i*4,.16,21.3,2.79,.062,"stone")
        for j in range(9):
            b.box(79.45+j*2.39,-22.32-i*4,.197,.039,2.67,.027,"trim")
    b.box(-91.76,-37.61,.02,5.65,36.7,.071,"brick")
    b.box(-54.65,-54.29,.03,70.21,2.36,.083,"plaza")
    b.box(-76.18,-37.14,.038,24.79,30.86,.102,"tile")
    for i in range(5):
        for j in range(5):
            x,y=-86.18+i*4.96,-48.79+j*5.89
            b.box(x,y,.127,4.23,4.88,.14,rng.choice(("park","brick","stone","park")))
            if rng.random()<.48:
                tree(x,y,rng.uniform(2.81,4.95),z=.18)
    for i in range(19):
        x,y=rng.uniform(-62.07,-25.23),rng.uniform(-49.97,-23.54)
        if abs(x+41.35)<3:
            continue
        tree(x,y,rng.uniform(4.5,8.36))
    for sx in (-48.47,-38.13):
        curb(b,(sx,-52.79,.024),(-26.47,-20.42,.024),1.92,.086,"plaza")
    for i in range(16):
        x,y=rng.uniform(-61,-30),rng.uniform(-49,-24)
        tree(x,y,rng.uniform(1,2.7),"red" if i%6==0 else "bush")
    # East courtyard enclosed by the inner arc.
    for x,y,size in ((39,-40,7.15),(44,-39,6.36),(45.7,-44.8,6.88),(48,-36,4.8)):
        tree(x,y,size)
    for x in (104.36,108.86,113.36):
        b.box(x,-25.83,.019,4.36,13.19,.073,"brick")
        b.box(x,-26.05,.068,3.62,12.3,.077,"stone")
    b.box(-96.19,-54.29,.02,13.96,3.91,.079,"brick")
    b.finish()


def build():
    rng.seed(19)
    Wing(1).build()
    Wing(-1).build()
    spine()
    bridges()
    service()
    yards()

