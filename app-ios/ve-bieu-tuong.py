from PIL import Image, ImageDraw, ImageFilter
import math, sys
def icon(N=1024, S=4):
    W=N*S
    bg=Image.new('RGB',(W,W))
    px=bg.load()
    # radial gradient deep green
    c0=(38,64,50); c1=(12,24,18)
    cx=cy=W/2
    for y in range(0,W,S):
        for x in range(0,W,S):
            d=min(1,math.hypot(x-cx,(y-cy*0.9))/(W*0.75))
            col=tuple(int(c0[i]*(1-d)+c1[i]*d) for i in range(3))
            for yy in range(S):
                for xx in range(S):
                    px[x+xx,y+yy]=col
    # glow
    glow=Image.new('L',(W,W),0); g=ImageDraw.Draw(glow)
    r=W*0.30; g.ellipse((cx-r,cy-r*1.02,cx+r,cy+r*0.98),fill=90)
    glow=glow.filter(ImageFilter.GaussianBlur(W*0.08))
    bg=Image.composite(Image.new('RGB',(W,W),(214,180,110)),bg,glow)
    d=ImageDraw.Draw(bg)
    gold=(232,205,145); cream=(246,236,212)
    # ring
    r=W*0.33; w=int(W*0.012)
    d.ellipse((cx-r,cy-r,cx+r,cy+r),outline=gold,width=w)
    # lotus petals
    base=(cx,cy+W*0.13)
    def petal(angle,length,width,fill):
        pts=[]
        for i in range(0,41):
            t=i/40
            # leaf shape along axis
            along=length*t
            half=width*math.sin(math.pi*t)**0.9*(1-0.25*t)
            pts.append((along,half))
        poly=[(a,h) for a,h in pts]+[(a,-h) for a,h in reversed(pts)]
        ca,sa=math.cos(angle),math.sin(angle)
        P=[(base[0]+a*ca-h*sa, base[1]+a*sa+h*ca) for a,h in poly]
        d.polygon(P,fill=fill)
    L=W*0.30
    for ang,ln,wd,f in [(-90-62,0.62,0.085,(200,166,98)),(-90+62,0.62,0.085,(200,166,98)),
                        (-90-34,0.86,0.10,gold),(-90+34,0.86,0.10,gold),(-90,1.0,0.115,cream)]:
        petal(math.radians(ang),L*ln,L*wd*2.2 if False else W*wd*0.55,f)
    # water line
    y=base[1]+W*0.035
    d.rounded_rectangle((cx-W*0.17,y,cx+W*0.17,y+W*0.012),radius=W*0.006,fill=gold)
    return bg.resize((N,N),Image.LANCZOS)
out=sys.argv[1]
icon().save(out+'/icon-1024.png')
# splash: plain dark with small ring
W=2732
sp=Image.new('RGB',(W,W),(15,26,20)); d=ImageDraw.Draw(sp)
r=120; d.ellipse((W/2-r,W/2-r,W/2+r,W/2+r),outline=(232,205,145),width=6)
sp.save(out+'/splash.png')
