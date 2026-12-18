using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.IO;

// A folded campus map, the river and a mint wayfinding pin.
// Render separately at each optical size so the pin silhouette survives 16 px.
internal static class Badge
{
    static Color Hex(int rgb) { return Color.FromArgb(255, Color.FromArgb(rgb)); }
    static GraphicsPath Tile(float x,float y,float n,float r)
    {
        var p = new GraphicsPath();
        p.AddArc(x,y,r,r,180,90);p.AddArc(x+n-r,y,r,r,270,90);
        p.AddArc(x+n-r,y+n-r,r,r,0,90);p.AddArc(x,y+n-r,r,r,90,90);p.CloseFigure();
        return p;
    }
    static void Polygon(Graphics g,int c0,int c1,params int[] pairs)
    {
        var p = new List<Point>();
        for (int i=0;i<pairs.Length;i+=2) p.Add(new Point(pairs[i],pairs[i+1]));
        using(var b=Vertical(160,474,c0,c1)) g.FillPolygon(b,p.ToArray());
    }
    static LinearGradientBrush Vertical(int a,int b,int x,int y)
    {
        return new LinearGradientBrush(new Point(0,a),new Point(0,b),Hex(x),Hex(y));
    }
    static void Disk(Graphics g,float x,float y,float r,Color c)
    {
        using (var b = new SolidBrush(c)) g.FillEllipse(b,x-r,y-r,r*2,r*2);
    }
    static GraphicsPath Pin(float dy)
    {
        var p=new GraphicsPath();
        p.AddBezier(298,336+dy,269,303+dy,193,239+dy,193,166+dy);
        p.AddBezier(193,166+dy,193,108+dy,240,61+dy,298,61+dy);
        p.AddBezier(298,61+dy,356,61+dy,403,108+dy,403,166+dy);
        p.AddBezier(403,166+dy,403,239+dy,327,303+dy,298,336+dy);
        p.CloseFigure();
        return p;
    }
    static Bitmap Paint(int size)
    {
        bool small = size<=32;
        int res = Math.Max(512,4*size);
        using (var bmp = new Bitmap(res,res,PixelFormat.Format32bppArgb))
        using (var g=Graphics.FromImage(bmp)) {
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.PixelOffsetMode = PixelOffsetMode.Half;
            g.ScaleTransform(res/512f,res/512f);
            using (var path=Tile(9,12,494,188))
            using (var shade=Vertical(0,512,0x34525b,0x061724))
                g.FillPath(shade,path);
            using (var path=Tile(10,8,492,186))
            using (var bg=Vertical(0,512,0x194253,0x081f30))
            using (var pen=new Pen(Color.FromArgb(91,106,232,218),3)) {
                g.FillPath(bg,path);g.DrawPath(pen,path);
                var state=g.Save();g.SetClip(path);
                using(var halo=new GraphicsPath()){
                    halo.AddEllipse(7,-193,590,560);
                    using(var light = new PathGradientBrush(halo)){
                        light.CenterColor=Color.FromArgb(128,49,162,158);
                        light.SurroundColors=new[]{Color.FromArgb(0,49,162,158)};
                        g.FillPath(light,halo);
                    }
                }
                g.Restore(state);
            }
            var baseState = g.Save();
            if(small){g.TranslateTransform(-27,-24);g.ScaleTransform(1.105f,1.105f);}
            Polygon(g,0x092435,0x0a1e2b,64,179,187,227,323,176,448,221,448,449,323,409,187,458,64,409);
            Polygon(g,0xe7fffa,0xb4dfe3,64,163,188,211,188,441,64,391);
            Polygon(g,0xb7dcd6,0x6ba4b5,188,211,324,164,324,393,188,441);
            Polygon(g,0xeafff4,0xb8e6db,324,164,448,205,448,432,324,393);
            using(var river=new GraphicsPath()){
                river.AddBezier(62,305,112,330,148,272,188,309);
                river.AddBezier(188,309,234,355,257,390,324,341);
                river.AddBezier(324,341,388,290,413,347,449,314);
                river.AddLine(449,314,449,341);
                river.AddBezier(449,341,404,361,383,320,324,375);
                river.AddBezier(324,375,267,426,201,379,179,344);
                river.AddBezier(179,344,140,289,107,356,62,332);
                river.CloseFigure();
                using(var rg=Vertical(260,425,0x278792,0x0d6a82))g.FillPath(rg,river);
            }
            if(!small){
                using(var route=new GraphicsPath()){
                    route.AddBezier(107,239,128,286,215,234,235,330);
                    route.AddBezier(235,330,250,377,282,341,301,333);
                    using(var trace=new Pen(Hex(0x306573),8)){
                        trace.DashPattern=new float[]{1.08f,1.43f};
                        trace.DashCap=DashCap.Round;g.DrawPath(trace,route);
                    }
                }
                using(var fold=new Pen(Color.FromArgb(105,253,255,247),3)){
                    g.DrawLine(fold,188,211,188,441);g.DrawLine(fold,324,199,324,393);
                }
            }
            Disk(g,109,241,small?23:18,Hex(0x225063));
            Disk(g,109,241,small?13:10,Hex(0xffbe59));
            using (var pin=Pin(8))
            using (var pen=new Pen(Hex(0x113747),small?30:21))
            using (var b=new SolidBrush(Hex(0x113747))) {
                pen.LineJoin=LineJoin.Round;g.DrawPath(pen,pin);g.FillPath(b,pin);
            }
            using (var pin=Pin(0))
            using (var pen=new Pen(Hex(0x113747),small?30:19))
            using (var b=Vertical(58,344,0x9affdc,0x12c7aa)) {
                pen.LineJoin=LineJoin.Round;g.DrawPath(pen,pin);g.FillPath(b,pin);
            }
            if (!small) {
                using(var pen=new Pen(Color.FromArgb(128,242,255,240),4))
                    g.DrawArc(pen,198,66,200,199,209,120);
            }
            Disk(g,298,168,small?48:43,Hex(0x103445));
            g.Restore(baseState);
            var result=new Bitmap(size,size,PixelFormat.Format32bppArgb);
            using(var scaled=Graphics.FromImage(result)){
                scaled.InterpolationMode=InterpolationMode.HighQualityBicubic;
                scaled.PixelOffsetMode=PixelOffsetMode.Half;
                scaled.CompositingMode=CompositingMode.SourceCopy;
                scaled.DrawImage(bmp,new Rectangle(0,0,size,size),0,0,res,res,GraphicsUnit.Pixel);
            }
            return result;
        }
    }
    static byte[] IconImage(Bitmap bmp)
    {
        int size=bmp.Width;
        using(var s=new MemoryStream()){
            if (size>48) bmp.Save(s,ImageFormat.Png);
            else using(var w=new BinaryWriter(s)){
                int stride=((size+31)/32)*4;
                w.Write(40);w.Write(size);w.Write(2*size);w.Write((short)1);w.Write((short)32);
                w.Write(0);w.Write(size*size*4);w.Write(0);w.Write(0);w.Write(0);w.Write(0);
                byte[] mask=new byte[size*stride];
                for(int y=size-1;y>=0;y--)for(int x=0;x<size;x++){
                    Color c=bmp.GetPixel(x,y);
                    w.Write(c.B);w.Write(c.G);w.Write(c.R);w.Write(c.A);
                    if(c.A==0)mask[(size-y-1)*stride+(x>>3)]|=(byte)(128>>(x&7));
                }
                w.Write(mask);
            }
            return s.ToArray();
        }
    }
    static int Main(string[] args)
    {
        if (args.Length!=1)return 2;
        string target=args[0];
        int[] sizes={16,20,24,32,40,48,64,96,128,256};
        var frames=new List<byte[]>();
        foreach(int n in sizes)using(var bitmap=Paint(n)) {
            if(n==256) bitmap.Save(Path.Combine(target,"roam.png"),ImageFormat.Png);
            frames.Add(IconImage(bitmap));
        }
        using(var stream=new FileStream(Path.Combine(target,"roam.ico"),FileMode.CreateNew))
        using(var w=new BinaryWriter(stream)){
            w.Write((short)0);w.Write((short)1);w.Write((short)sizes.Length);
            int pos=6+16*sizes.Length;
            for(int i=0;i<sizes.Length;i++){
                int n=sizes[i];
                w.Write((byte)(n==256?0:n));w.Write((byte)(n==256?0:n));
                w.Write((short)0);w.Write((short)1);w.Write((short)32);
                w.Write(frames[i].Length);w.Write(pos);pos+=frames[i].Length;
            }
            foreach(var blob in frames)w.Write(blob);
        }
        return 0;
    }
}
