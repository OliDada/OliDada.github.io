"""Draws the site's own lettering. Every round letter is the Ó from the logo: a fat ring with a small hole,
and every accent is the logo's tilted capsule (never the dot on an i, which would read as í). Output: OliD.woff2"""
import math,sys
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union as U
from shapely import affinity as A
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
SOFT='soft' in sys.argv                # python3 make_font.py soft: the slimmer cut, with open holes, for headings
W=79                                   # half the stroke
thin=lambda w:w if not SOFT or w>W else max(w,68)
def L(*p,w=W): return LineString(p).buffer(thin(w),quad_segs=14)
def arc(cx,cy,rx,a,b,ry=None,w=W,n=60):
    ry=ry or rx; return LineString([(cx+rx*math.cos(math.radians(a+(b-a)*i/n)),cy+ry*math.sin(math.radians(a+(b-a)*i/n))) for i in range(n+1)]).buffer(thin(w),quad_segs=14)
def ring(cx=280,cy=280,rx=201,ry=None,w=W): return arc(cx,cy,rx,0,360,ry,w,96)
def cap(x,y,s=1): return L((x-38*s,y-22*s),(x+44*s,y+36*s),w=62*s)     # the accent from the logo
G={}
def g(c,adv,*s): G[c]=(adv,U(s))
R,T,X,D=481,721,481,-170
g('a',590,ring(),L((R,79),(R,X))); g('b',590,ring(310),L((109,79),(109,T))); g('c',520,arc(280,280,201,48,312)); g('d',590,ring(),L((R,79),(R,T)))
g('e',560,arc(280,280,201,0,318),L((90,262),(480,262),w=30)); g('f',400,L((170,79),(170,560)),arc(305,586,135,180,75),L((70,455),(310,455),w=64))
g('g',590,ring(),L((R,X),(R,-20)),arc(285,-20,196,0,-130,165))
n=lambda x,r=163:(arc(x+r,X-r,r,180,0),L((x+2*r,X-r),(x+2*r,79)))
g('h',590,L((109,79),(109,T)),*n(109)); g('i',238,L((119,79),(119,X)),Point(119,690).buffer(88,quad_segs=20)); g('j',250,L((141,X),(141,-20)),arc(20,-20,121,0,-95,150),Point(141,690).buffer(88,quad_segs=20))
g('k',560,L((109,79),(109,T)),L((425,X),(160,270)),L((230,320),(435,79))); g('l',238,L((119,79),(119,T)))
g('m',850,L((109,79),(109,X)),*n(109,152),*n(413,152)); g('n',590,L((109,79),(109,X)),*n(109)); g('o',560,ring())
g('p',590,ring(310),L((109,X),(109,D))); g('q',590,ring(),L((R,X),(R,D))); g('r',420,L((109,79),(109,X)),arc(290,300,181,180,70))
g('s',490,arc(245,392,150,35,270,110,46),arc(245,172,154,90,-145,110,46)); g('t',410,L((170,210),(170,650)),arc(290,200,120,180,275,121),L((70,455),(315,455),w=64))
g('u',590,L((109,X),(109,242)),arc(272,242,163,180,360),L((435,X),(435,79))); g('v',540,L((92,X),(270,95)),L((270,95),(448,X)))
g('w',790,L((88,X),(235,95)),L((235,95),(395,440)),L((395,440),(555,95)),L((555,95),(702,X))); g('x',540,L((100,X),(440,79)),L((440,X),(100,79))); g('y',540,L((92,X),(280,100)),L((448,X),(195,D)))
g('z',500,L((95,485),(405,485),w=72),L((400,480),(100,78),w=72),L((95,74),(405,74),w=72))
c=681
g('A',650,L((95,79),(325,c)),L((325,c),(555,79)),L((190,225),(460,225),w=58)); g('B',610,L((119,79),(119,c)),arc(330,522,155,90,-90,155),L((119,677),(330,677)),arc(345,229,160,90,-90,150),L((119,79),(345,79)),L((119,378),(340,378),w=66))
g('C',640,arc(345,380,262,46,314,301)); g('D',670,L((119,79),(119,c)),arc(300,380,255,90,-90,301),L((119,c),(300,c)),L((119,79),(300,79)))
g('E',540,L((119,79),(119,c)),L((119,688),(430,688),w=72),L((119,380),(400,380),w=68),L((119,72),(430,72),w=72)); g('F',520,L((119,79),(119,c)),L((119,688),(430,688),w=72),L((119,370),(390,370),w=68))
g('G',690,arc(345,380,262,46,360,301),L((400,330),(600,330),w=66)); g('H',670,L((119,79),(119,c)),L((551,79),(551,c)),L((119,380),(551,380),w=72)); g('I',238,L((119,79),(119,c))); g('J',480,L((361,c),(361,250)),arc(200,250,161,0,-160,171))
g('K',620,L((119,79),(119,c)),L((490,c),(160,350)),L((240,420),(500,79))); g('L',510,L((119,79),(119,c)),L((119,74),(400,74),w=74)); g('M',820,L((119,79),(119,c)),L((119,c),(410,250)),L((410,250),(701,c)),L((701,c),(701,79))); g('N',690,L((119,79),(119,c)),L((119,c),(571,79)),L((571,79),(571,c)))
g('O',740,ring(370,380,291,301)); g('P',590,L((119,79),(119,c)),arc(320,490,171,90,-90,191),L((119,c),(320,c)),L((119,299),(320,299))); g('Q',740,ring(370,380,291,301),L((450,210),(640,40))); g('R',620,L((119,79),(119,c)),arc(320,500,165,90,-90,181),L((119,c),(320,c)),L((119,319),(320,319)),L((330,310),(495,79)))
g('S',580,arc(290,532,192,32,270,160,62),arc(290,226,198,90,-148,153,62)); g('T',600,L((300,79),(300,c)),L((85,c),(515,c))); g('U',660,L((109,c),(109,300)),arc(330,300,221,180,360),L((551,300),(551,c))); g('V',650,L((92,c),(325,95)),L((325,95),(558,c)))
g('W',940,L((90,c),(270,95)),L((270,95),(470,600)),L((470,600),(670,95)),L((670,95),(850,c))); g('X',630,L((105,c),(525,79)),L((525,c),(105,79))); g('Y',620,L((92,c),(310,360)),L((528,c),(310,360)),L((310,360),(310,79))); g('Z',590,L((100,686),(480,686),w=74),L((475,680),(110,80),w=74),L((100,74),(490,74),w=74))
g('0',620,ring(310,380,221,301)); g('1',360,L((210,79),(210,c)),L((210,c),(95,590))); g('2',560,arc(270,500,180,160,-40,181),L((408,384),(110,82)),L((110,74),(450,74),w=74)); g('3',560,arc(260,530,165,150,-90,151,74),arc(265,230,180,90,-150,156,74)); g('4',620,L((400,79),(400,c)),L((400,c),(95,260)),L((95,240),(520,240),w=70))
g('5',560,L((150,686),(440,686),w=74),L((150,686),(130,420),w=74),arc(265,262,188,135,-145,188,74)); g('6',580,ring(290,270,191),L((360,c),(115,340))); g('7',540,L((90,c),(450,c)),L((450,c),(210,79))); g('8',580,ring(290,540,160,141,74),ring(290,235,190,161,74)); g('9',580,ring(290,490,191),L((465,420),(220,79)))
dot=Point(105,92).buffer(92,quad_segs=20)
g('.',210,dot); g(',',210,L((120,90),(75,-50),w=70)); g('!',230,L((115,300),(115,c)),A.translate(dot,10,0)); g('?',540,arc(270,520,175,160,-60,161),L((300,370),(262,290)),A.translate(dot,155,0)); g('-',380,L((90,280),(290,280),w=68)); g(':',220,A.translate(dot,5,0),A.translate(dot,5,370)); g("'",200,L((105,T),(90,590),w=60)); g('’',200,L((115,T),(80,590),w=60)); g('&',640,ring(270,545,125,120,70),arc(260,235,175,125,360,165,74),L((205,455),(545,79),w=74)); g('“',340,L((80,590),(115,T),w=58),L((230,590),(265,T),w=58)); g('”',340,L((115,T),(80,590),w=58),L((265,T),(230,590),w=58)); g('/',460,L((90,0),(370,760),w=60)); g('*',300,cap(145,620)); g('+',560,L((90,300),(470,300),w=68),L((280,110),(280,490),w=68))
def acc(ch,base,y,x=None,up=0):
    a,s=G[base]; x=x if x else (s.bounds[0]+s.bounds[2])/2; G[ch]=(a,U([s,cap(x,y)]))
for ch,b,x in(('á','a',280),('é','e',280),('ó','o',285),('ú','u',272),('ý','y',270)): acc(ch,b,680,x)
G['í']=(238,U([L((119,79),(119,X)),cap(122,680)])); G['ı']=(238,L((119,79),(119,X)))
for ch,b in(('Á','A'),('É','E'),('Í','I'),('Ó','O'),('Ú','U'),('Ý','Y')): acc(ch,b,885)
G['ö']=(560,U([ring(),cap(185,670,.85),cap(385,670,.85)])); G['Ö']=(740,U([G['O'][1],cap(270,880),cap(480,880)]))
g('ð',580,ring(285),arc(150,330,331,0,62,390),L((215,600),(480,725),w=50)); g('þ',590,ring(310),L((109,T),(109,D))); g('Þ',590,L((119,0+79),(119,c)),arc(320,380,165,90,-90,166),L((119,546),(320,546)),L((119,214),(320,214))); g('Ð',710,A.translate(G['D'][1],40,0),L((70,380),(330,380),w=58))
g('æ',860,ring(),A.translate(G['e'][1],300,0)); g('Æ',900,L((90,79),(400,c)),L((430,79),(430,c)),L((430,688),(770,688),w=72),L((430,380),(740,380),w=68),L((430,72),(770,72),w=72),L((215,235),(430,235),w=56)); G[' ']=(230,None)
# fatten everything, then swap every hole for a small round one, like the hole in the logo
def fat(s):
    if SOFT: return s.buffer(-20,quad_segs=14)
    s=s.buffer(27,quad_segs=14); out=[]
    for p in (s.geoms if hasattr(s,'geoms') else [s]):
        holes=[Polygon(r) for r in p.interiors]; q=Polygon(p.exterior)
        for h in holes:
            if h.area<1500: continue
            c=h.centroid; r=max(46,min(104,.9*math.sqrt(h.area/math.pi))); q=q.difference(c.buffer(r,quad_segs=20))
        out.append(q)
    return U(out)
G={k:(a+(46 if b is not None else 10),fat(A.translate(b,23,0)) if b is not None else None) for k,(a,b) in G.items()}
cut=lambda x:LineString([(x+318,188),(x+640,170)]).buffer(21,quad_segs=8)
for ch,x in(() if SOFT else (('e',0),('é',0),('æ',300))): G[ch]=(G[ch][0],G[ch][1].difference(cut(x+23)))
names={};order=['.notdef'];cm={};gl={};met={}
def pen(s):
    p=TTGlyphPen(None)
    if s is not None and not s.is_empty:
        for poly in (s.geoms if hasattr(s,'geoms') else [s]):
            poly=poly.simplify(.35)
            for i,r in enumerate([poly.exterior,*poly.interiors]):
                if Polygon(r).area<260: continue
                c=list(r.coords)[:-1]
                if r.is_ccw==(i==0): c=c[::-1]
                p.moveTo(tuple(map(round,c[0]))); [p.lineTo(tuple(map(round,q))) for q in c[1:]]; p.closePath()
    return p.glyph()
gl['.notdef']=pen(ring());met['.notdef']=(560,0)
for ch,(adv,s) in G.items():
    n='u%04X'%ord(ch); order.append(n); cm[ord(ch)]=n; gl[n]=pen(s); met[n]=(adv-22,round(s.bounds[0]) if s is not None else 0)
fb=FontBuilder(1000,isTTF=True); fb.setupGlyphOrder(order); fb.setupCharacterMap(cm); fb.setupGlyf(gl); fb.setupHorizontalMetrics(met); fb.setupHorizontalHeader(ascent=980,descent=-300); fb.setupNameTable(dict(familyName='OliD Soft' if SOFT else 'OliD',styleName='Regular')); fb.setupOS2(sTypoAscender=980,sTypoDescender=-300,usWinAscent=1050,usWinDescent=320); fb.setupPost(); fb.font.flavor='woff2'; fb.save('OliDSoft.woff2' if SOFT else 'OliD.woff2'); print(len(order),'glyphs')
