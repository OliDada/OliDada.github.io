# The instruments, and the ways of writing for them that every Tallow song uses
import json,random,re,math
import json,random,re
SC={'major':[0,2,4,5,7,9,11],'minor':[0,2,3,5,7,8,10],'dorian':[0,2,3,5,7,9,10],'phrygian':[0,1,3,5,7,8,10],'mixolydian':[0,2,4,5,7,9,10]}
NN=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]
P=dict(
 flute={"wave":"sine","volume":.3,"attack":.08,"decay":.2,"sustain":.8,"release":.2,"vibrato":12,"vibratoRate":5,"reverb":.35,"preset":"Flute","role":"lead"},
 pluck={"wave":"sawtooth","volume":.2,"attack":.002,"decay":.25,"sustain":0,"release":.2,"filter":900,"resonance":4,"filterEnv":.9,"reverb":.2,"delay":.2,"preset":"Pluck","role":"keys"},
 soft={"wave":"triangle","volume":.26,"attack":.04,"decay":.3,"sustain":.7,"release":.3,"vibrato":10,"vibratoRate":5,"reverb":.3,"delay":.2,"preset":"Soft Lead","role":"lead"},
 strings={"wave":"sawtooth","volume":.11,"attack":.3,"decay":.5,"sustain":.8,"release":.6,"filter":2200,"unison":3,"spread":10,"vibrato":6,"vibratoRate":5,"reverb":.4,"preset":"Strings","role":"pad"},
 choir={"wave":"triangle","volume":.16,"attack":.5,"decay":.6,"sustain":.75,"release":1,"filter":1600,"resonance":3,"unison":3,"spread":16,"vibrato":8,"vibratoRate":4.5,"reverb":.6,"preset":"Choir","role":"pad"},
 glass={"wave":"triangle","volume":.12,"attack":1.2,"decay":1,"sustain":.8,"release":2,"unison":2,"spread":10,"reverb":.6,"delay":.2,"preset":"Glass Pad","role":"pad"},
 box={"wave":"triangle","volume":.22,"attack":.001,"decay":.5,"sustain":0,"release":.6,"octave":1,"filter":5000,"reverb":.35,"delay":.15,"preset":"Music Box","role":"keys"},
 bell={"wave":"sine","volume":.24,"attack":.002,"decay":1.6,"sustain":0,"release":1.2,"octave":1,"unison":2,"spread":4,"reverb":.4,"delay":.25,"preset":"Bell","role":"keys"},
 organ={"wave":"triangle","volume":.22,"attack":.02,"decay":.1,"sustain":.9,"release":.1,"filter":2400,"unison":3,"spread":6,"vibrato":7,"vibratoRate":6,"reverb":.2,"preset":"Organ","role":"keys"},
 wind={"wave":"noise","volume":.3,"attack":.6,"decay":1,"sustain":.7,"release":1.2,"filter":1500,"resonance":6,"reverb":.5,"preset":"Wind","role":"lead"},
 sub={"wave":"sine","volume":.45,"attack":.005,"decay":.2,"sustain":.9,"release":.1,"octave":-1,"preset":"Sub Bass","role":"bass"},
 pbass={"wave":"square","volume":.2,"attack":.002,"decay":.3,"sustain":.1,"release":.1,"filter":700,"filterEnv":.6,"octave":-1,"preset":"Pluck Bass","role":"bass"},
 sbass={"wave":"sawtooth","volume":.24,"attack":.003,"decay":.2,"sustain":.4,"release":.1,"filter":600,"resonance":6,"filterEnv":.7,"octave":-1,"preset":"Synth Bass","role":"bass"})
D=dict(kick="Kick",snare="Snare",hat="Hi-hat",tom="Tom",perc="Perc",clap="Clap",openhat="Open Hat")
COL=["#9b87ff","#4fd1c5","#ff7aa8","#ffb547","#6fb6ff","#a3e05f","#ff8a5c","#e07bff","#5ce0a0","#ffd95c"]
# an orchestra. Everything the player can do, once per instrument
I=dict(
 flute=dict(wave="sine",volume=.2,attack=.06,decay=.2,sustain=.85,release=.16,ring=[2,.35,.25,.25],breath=.07,vibrato=14,vibratoRate=5.1,vibratoDelay=.28,reverb=.34,body=[[800,3,1.2],[2600,3,1]],human=.012,role="lead"),
 whistle=dict(wave="sine",volume=.15,attack=.04,decay=.2,sustain=.85,release=.12,octave=1,breath=.05,vibrato=20,vibratoRate=5.6,vibratoDelay=.2,reverb=.4,human=.01,role="lead"),
 clarinet=dict(wave="square",volume=.075,attack=.045,decay=.25,sustain=.8,release=.12,filter=1500,touch=.4,vibrato=5,vibratoRate=4.8,vibratoDelay=.35,breath=.02,reverb=.28,body=[[420,4,1.4],[1500,2,1]],human=.012,role="lead"),
 oboe=dict(wave="sawtooth",volume=.07,attack=.04,decay=.2,sustain=.8,release=.12,filter=3200,touch=.35,vibrato=11,vibratoRate=5.4,vibratoDelay=.25,reverb=.3,body=[[300,-8,.8],[1050,9,2.2],[2900,6,2]],human=.012,role="lead"),
 violin=dict(wave="sawtooth",volume=.075,attack=.09,decay=.3,sustain=.88,release=.22,filter=4200,touch=.4,unison=2,spread=9,vibrato=15,vibratoRate=5.8,vibratoDelay=.18,breath=.03,reverb=.38,body=[[290,5,1.4],[480,-3,1.5],[1100,4,1.4],[2700,5,1.2],[5200,-6,"high"]],human=.014,role="lead"),
 cello=dict(wave="sawtooth",volume=.105,attack=.1,decay=.3,sustain=.88,release=.28,filter=2300,touch=.4,unison=2,spread=8,vibrato=12,vibratoRate=5.2,vibratoDelay=.22,breath=.035,reverb=.36,body=[[115,3,1.2],[250,5,1.6],[620,3,1.2],[1600,3,1]],human=.014,role="lead"),
 strings=dict(wave="sawtooth",volume=.062,attack=.32,decay=.6,sustain=.85,release=.7,filter=2700,touch=.45,unison=4,spread=19,vibrato=7,vibratoRate=5.3,reverb=.45,body=[[280,3,1.2],[1200,2,1],[3000,-3,"high"]],human=.02,role="pad"),
 marcato=dict(wave="sawtooth",volume=.085,attack=.012,decay=.13,sustain=.32,release=.1,filter=2300,filterEnv=.18,touch=.4,unison=3,spread=14,reverb=.24,body=[[240,4,1.4],[1100,3,1.2],[4200,-5,"high"]],human=.008,role="pad"),
 pizz=dict(wave="string",bright=.32,volume=.3,attack=.001,decay=.18,sustain=.12,release=.12,filter=2200,reverb=.3,body=[[260,4,1.5]],human=.01,role="keys"),
 harp=dict(wave="string",bright=.42,volume=.3,attack=.001,decay=1.6,sustain=.35,release=.9,filter=4200,touch=.4,reverb=.38,delay=.06,body=[[220,3,1.2]],human=.012,role="keys"),
 guitar=dict(wave="string",bright=.62,volume=.27,attack=.001,decay=1.2,sustain=.3,release=.3,filter=3600,touch=.5,reverb=.2,body=[[110,5,2],[215,4,2],[3000,-3,1]],human=.012,role="keys"),
 cembalo=dict(wave="string",bright=1,volume=.17,attack=.001,decay=.9,sustain=.25,release=.1,octave=0,unison=2,spread=5,reverb=.24,body=[[180,-6,"low"],[2600,5,1]],human=.008,role="keys"),
 dulcimer=dict(wave="string",bright=.95,volume=.2,attack=.001,decay=.8,sustain=.2,release=.5,unison=2,spread=7,reverb=.36,delay=.08,body=[[200,-5,"low"],[1800,4,1]],human=.012,role="keys"),
 celesta=dict(wave="sine",volume=.17,attack=.001,decay=1.1,sustain=0,release=.8,octave=1,ring=[4,1.1,.12,0],reverb=.42,delay=.12,human=.01,role="keys"),
 box=dict(wave="sine",volume=.17,attack=.001,decay=1.3,sustain=0,release=1,octave=1,ring=[6.27,.5,.08,0],reverb=.42,delay=.1,human=.018,role="keys"),
 bell=dict(wave="sine",volume=.17,attack=.001,decay=3.4,sustain=0,release=2.6,ring=[2.76,1.7,1.6,.02],unison=2,spread=5,reverb=.5,human=.01,role="keys"),
 toll=dict(wave="sine",volume=.3,attack=.002,decay=5,sustain=0,release=4,octave=-1,ring=[2.41,2.6,2.4,.03],unison=2,spread=7,reverb=.55,role="keys"),
 choir=dict(wave="sawtooth",volume=.05,attack=.4,decay=.6,sustain=.85,release=.9,filter=2600,unison=4,spread=24,vibrato=10,vibratoRate=4.7,breath=.035,reverb=.6,body=[[180,-7,"low"],[620,11,3],[1080,8,3.5],[2500,4,3],[3800,-8,"high"]],human=.03,role="pad"),
 chant=dict(wave="sawtooth",volume=.075,attack=.07,decay=.3,sustain=.7,release=.2,filter=2000,unison=4,spread=26,breath=.05,reverb=.45,body=[[420,10,2.6],[820,8,3],[2300,3,3],[3400,-8,"high"]],human=.02,role="pad"),
 horn=dict(wave="sawtooth",volume=.085,attack=.055,decay=.3,sustain=.8,release=.25,filter=1100,filterEnv=.12,touch=.5,unison=2,spread=7,vibrato=4,vibratoRate=5,reverb=.42,body=[[350,4,1.2],[900,2,1.2]],human=.012,role="lead"),
 brass=dict(wave="sawtooth",volume=.09,attack=.03,decay=.25,sustain=.72,release=.16,filter=1900,filterEnv=.22,touch=.55,unison=3,spread=10,reverb=.34,body=[[480,3,1.2],[1500,4,1.2]],human=.01,role="lead"),
 organ=dict(wave="sine",volume=.1,attack=.03,decay=.1,sustain=.95,release=.16,ring=[2,.9,3,.9],unison=3,spread=8,vibrato=4,vibratoRate=6,reverb=.5,body=[[2400,3,1]],role="pad"),
 squeeze=dict(wave="sawtooth",volume=.05,attack=.05,decay=.2,sustain=.85,release=.1,filter=2600,unison=3,spread=22,vibrato=5,vibratoRate=5.5,breath=.02,reverb=.22,body=[[520,4,1.5],[1700,4,1.5],[200,-4,"low"]],human=.014,role="keys"),
 glass=dict(wave="sine",volume=.1,attack=1.1,decay=1,sustain=.8,release=2,ring=[3,.25,2,.5],unison=2,spread=12,vibrato=5,vibratoRate=3.2,reverb=.6,delay=.1,role="pad"),
 air=dict(wave="noise",volume=.12,attack=1.6,decay=1,sustain=.8,release=2.4,filter=2600,reverb=.6,role="pad"),
 bass=dict(wave="triangle",volume=.25,attack=.012,decay=.4,sustain=.7,release=.14,filter=900,octave=-1,ring=[1,.6,.12,.1],body=[[90,3,1.2]],human=.006,role="bass"),
 dbass=dict(wave="string",bright=.3,volume=.42,attack=.001,decay=.7,sustain=.3,release=.12,octave=-1,filter=1100,reverb=.1,body=[[85,5,1.4],[180,3,1.2]],human=.008,role="bass"),
 bow=dict(wave="sawtooth",volume=.12,attack=.05,decay=.3,sustain=.8,release=.2,octave=-1,filter=900,unison=2,spread=8,reverb=.24,body=[[95,4,1.2]],human=.01,role="bass"),
 timp=dict(wave="sine",volume=.3,attack=.002,decay=.75,sustain=0,release=.6,octave=-1,drop=.35,dropTime=.02,ring=[1.5,1.6,.16,.05],breath=.12,reverb=.36,human=.006,role="bass"),
 skin=dict(wave="triangle",volume=.27,attack=.001,decay=.3,sustain=0,release=.25,octave=-1,drop=1.1,dropTime=.022,ring=[1.71,1.4,.05,0],breath=1.1,reverb=.26,human=.006,role="bass"),
 swell=dict(wave="noise",volume=.2,attack=1.4,decay=.3,sustain=1,release=1.1,filter=9000,reverb=.35,role="pad"),
)
TG={'tallow-boss.json':-24.5,'tallow-boss-2.json':-24.5,'tallow-the-last-one.json':-24,'tallow-what-was-burning.json':-23.5,'tallow-dawn.json':-24.5,'tallow-village.json':-28,'tallow-title.json':-27.5,'tallow-prologue.json':-30,'tallow-very-quiet.json':-38,'tallow-a-year.json':-30,'tallow-they-will-ask-again.json':-29}
SOFT={'morning','leaves','the water','lit windows','it blinked','the gate','opening the book','white','he sees you','breath','they stand up','round the floor','it lifts its head','listening','it gets up','only the wick','tuning up','dusk','it stands','one spark','lower'}
class Song:
    def __init__(s,title,key,scale,bpm,seed,bar=16,**k):
        s.o={"format":"olid-song","version":1,"author":"olid.is","game":"tallow","title":title,"bpm":bpm,"stepsPerBeat":k.pop('spb',4),"swing":k.pop('swing',0),"key":key,"scale":scale,"volume":k.pop('volume',.8),"loopFrom":k.pop('loopFrom',0),"fx":{"delaySteps":3,"delayFeedback":.28,"hall":2.6,**k.pop('fx',{})},"arrangement":[],"instruments":{},"patterns":{}}
        s.root=NN.index(key); s.sc=SC[scale]; s.r=random.Random(seed); s.bar=bar
    def ins(s,*a,**kw):
        for n,p,*o in a: s.o["instruments"][n]={"type":"synth",**I[p],**(o[0] if o else {}),"preset":p.title(),"color":COL[len(s.o["instruments"])%10]}
        return s
    def drum(s,name,kind,vol,**k): s.o["instruments"][name]={"type":"drum","kind":kind,"volume":vol,"role":"drum","kit":"classic",**k,"color":COL[len(s.o["instruments"])%10]}
    def midi(s,d,o,sharp=0): return 12*(o+1)+s.root+s.sc[d%7]+12*(d//7)+sharp
    def nm(s,m): return NN[m%12]+str(m//12-1)
    def pat(s,name,ch,r7=False,colors=None):
        s.name=name; s.ch=ch; s.steps=len(ch)*s.bar; s.r7=r7; s.p=s.o["patterns"][name]={"steps":s.steps,"chords":[c%7 for c in ch],"tracks":{}}; return s
    def put(s,t,st,m,ln,v):
        if 0<=st<s.steps: s.p["tracks"].setdefault(t,[]).append([round(st,2) if st%1 else int(st),s.nm(m) if m is not None else None,ln,round(max(.08,min(1,v*s.r.uniform(.94,1.03))),2)])
    # the shape of a phrase: it leans towards the middle of every four bars
    def arc(s,st,k=.16): u=(st%(4*s.bar))/(4*s.bar); return 1-k+k*math.sin(math.pi*min(1,u*1.12))
    def tones(s,c,seventh=False):
        q=[0,2,4]+([6] if seventh else []); return [(s.midi(c+x,0,1 if s.r7 and (c+x)%7==6 and c%7==4 else 0))%12 for x in q]
    # a tune: (step, degree, length[, sharpen])
    def mel(s,t,oct,L,at=0,v=.9,harm=None,legato=1.0):
        for n in L:
            st,d,ln=n[:3]; sh=n[3] if len(n)>3 else 0; b=st%s.bar; vv=v*s.arc(at+st)*(1 if b==0 else .94 if b%4==0 else .86)
            m0=s.midi(d,oct,sh)
            if ln>=4 and not getattr(s,'wrong',0): # a long note may not rub against the chord under it
                c=s.tones(s.ch[int(((at+st)%s.steps)//s.bar)])
                if m0%12 not in c and any((m0+x)%12 in c for x in(1,-1)): m0=min((m0+x for x in(-3,-2,-1,1,2,3) if (m0+x)%12 in c),key=lambda q:(abs(q-m0),q))
            s.put(t,at+st,m0,ln*legato,vv)
            if harm: # a second voice below: the nearest note of the chord at least a third down
                c=s.tones(s.ch[int(((at+st)%s.steps)//s.bar)]); m=m0-3
                while m%12 not in c: m-=1
                s.put(harm,at+st,m,ln*legato,vv*.75)
    # chords that move as little as they can
    def pad(s,t,lo,hi,v=.7,n=4,sev=False,ln=None,swell=0,hits=None):
        prev=None
        for b,c in enumerate(s.ch):
            pc=s.tones(c,sev); C=[m for m in range(lo,hi+1) if m%12 in pc]
            best=None
            for i in range(len(C)-n+1):
                q=C[i:i+n]
                if len({m%12 for m in q})<min(3,n): continue
                k=sum(abs(a-b_) for a,b_ in zip(q,prev)) if prev else abs(sum(q)/n-(lo+hi)/2)*n
                if best is None or k<best[0]: best=(k,q)
            q=best[1] if best else C[:n]; prev=q
            for st,l,vv in (hits or [(0,ln or s.bar,1)]):
                for m in q: s.put(t,b*s.bar+st,m,l,v*vv*s.arc(b*s.bar)*(1+swell*(b/max(1,len(s.ch)-1)-.5)))
    def fig(s,t,oct,shape,every=2,v=.7,ln=None,acc=4,sev=False):
        for b,c in enumerate(s.ch):
            for i in range(int(s.bar/every)):
                q=shape[(i+(b%2)*(s.bar//every if len(shape)>s.bar//every else 0))%len(shape)]
                if q is None: continue
                d=c+q; sh=1 if s.r7 and d%7==6 and c%7==4 else 0; st=b*s.bar+i*every
                s.put(t,st,s.midi(d,oct,sh),ln or every*1.6,v*s.arc(st)*(1 if (i*every)%s.bar==0 else .88 if (i*every)%acc==0 else .7))
    def low(s,t,oct,R,v=.85,walk=False):
        for b,c in enumerate(s.ch):
            for st,q,ln in R: s.put(t,b*s.bar+st,s.midi(c+q,oct),ln,v*(1 if st==0 else .82))
            if walk and b+1<len(s.ch):
                a,z=s.midi(c,oct),s.midi(s.ch[b+1],oct); s.put(t,(b+1)*s.bar-2,z+(1 if a>z else -1)*(1 if s.r.random()<.5 else 2),2,v*.7)
    # a slow line against the tune, by step
    def line(s,t,lo,hi,v=.6,every=None,start=None):
        every=every or s.bar//2; m=start or (lo+hi)//2; dr=1
        for st in range(0,s.steps,every):
            pc=s.tones(s.ch[st//s.bar],st%s.bar!=0); C=sorted([x for x in range(lo,hi+1) if x%12 in pc],key=lambda x:(abs(x-m-dr*2),x)); m=C[0]
            if m>hi-3: dr=-1
            if m<lo+3: dr=1
            s.put(t,st,m,every,v*s.arc(st))
    def hit(s,t,L,v=1,bars=1,only=None,note=None):
        w=s.bar*bars
        for b in range(s.steps//w):
            if only is not None and b not in only: continue
            for h in L:
                st,vv=h if isinstance(h,tuple) else (h,1); m=None if s.o["instruments"][t]["type"]=="drum" else note if note is not None else s.midi(s.ch[int(b*w+st)//s.bar],2)
                s.put(t,b*w+st,m,2,v*vv)
    def roll(s,t,bar,v0,v1,note=None,every=1):
        n=s.bar//every
        for i in range(n): s.put(t,bar*s.bar+i*every,None if s.o["instruments"][t]["type"]=="drum" else (note or s.midi(s.ch[bar],2)),every,v0+(v1-v0)*i/n)
    def rise(s,t,bar,v=.8,note=96): s.put(t,bar*s.bar,note,s.bar-1,v)
    def battle(s):
        s.ins(("Battle Low","skin"),("Battle Strings","marcato",dict(volume=.17)),("Battle Brass","brass",dict(volume=.115)));s.drum("Battle Snare","snare",.26,pitch=.75,reverb=.25);s.drum("Battle Shaker","hat",.12,pitch=.7,decay=1.5)
    def fight(s,oct,dr,sn,ost,every=2,brass=True,v=.8):
        s.hit("Battle Low",dr,v,note=36+(s.root if s.root<8 else s.root-12)+12);s.hit("Battle Snare",sn,.9);s.hit("Battle Shaker",[(i,1 if i%4==0 else .55) for i in range(0,s.bar,every)],.9);s.fig("Battle Strings",oct,ost,every,v,every*.8)
        if brass:s.pad("Battle Brass",48,68,.7,3,hits=[(0,3,1),(s.bar-6,2,.7)])
        s.roll("Battle Snare",len(s.ch)-1,.2,.9)
    def save(s,arr,file):
        s.o["arrangement"]=arr
        for p in s.o["patterns"].values():
            for k in p["tracks"]: p["tracks"][k].sort(key=lambda n:n[0])
        # every part as loud as it should be next to the others (cal.py measures, this puts it right)
        try:C=json.load(open('levels.json')).get(file)
        except Exception:C=None
        if C:
            main=TG.get(file,-29);W={}
            for n,p in s.o["patterns"].items():
                want=main-(3.5 if n in SOFT else 0);W[n]=want-C[n]
            top=max(W.values());s.o["volume"]=round(min(1.9,10**(top/20)*C['_vol']),3)
            if '_battle' in C:
                g=10**((main-2-C['_battle']-top)/20)
                for k,i in s.o["instruments"].items():
                    if k.startswith("Battle"):i["volume"]=round(i["volume"]*g,3)
            for n,p in s.o["patterns"].items():
                g=10**((W[n]-top)/20)
                for k,L in p["tracks"].items():
                    if k.startswith("Battle"):continue
                    for q in L:q[3]=round(max(.05,q[3]*g),2)
        used={k for p in s.o["patterns"].values() for k in p["tracks"]}; s.o["instruments"]={k:v for k,v in s.o["instruments"].items() if k in used}
        t=json.dumps(s.o,indent=1,ensure_ascii=False); t=re.sub(r'\[\s+([^\[\]{}]*?)\s+\]',lambda m:'['+re.sub(r'\s*\n\s*',' ',m[1])+']',t); t=re.sub(r'\],\n\s+\[','],[',t)
        open('../../music/songs/'+file,'w').write(t+'\n'); st=sum(s.o["patterns"][a]["steps"] for a in arr); print(f"{file:36s}{st*60/s.o['bpm']/s.o['stepsPerBeat']:6.1f}s  {len(t)//1024} KB")
sh=lambda L,o:[(n[0]+o,)+tuple(n[1:]) for n in L]
st_=lambda L,k:[(n[0]*k,n[1],n[2]*k)+tuple(n[3:]) for n in L]
tr=lambda L,d:[(n[0],n[1]+d)+tuple(n[2:]) for n in L]
