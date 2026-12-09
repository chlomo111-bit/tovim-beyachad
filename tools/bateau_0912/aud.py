import json,subprocess,numpy as np
TEMPO=1.3
W=[("למה",0,.24),("הים",.32,.52),("כחול",.64,1.12),("רבים",1.2,1.867),("חושבים",1.92,2.32),("שזה",2.4,2.56),("בגלל",2.6,2.84),("השמיים",2.88,3.52),("והפתעה",3.84,4.8),("זה",4.88,4.96),("לא",5.04,5.2),("נכון",5.44,5.76),("המים",6.16,6.56),("עצמם",6.76,7.12),("בולעים",7.24,7.52),("את",7.6,7.68),("האור",7.72,7.92),("האדום",7.96,8.56),("ואחריו",8.64,9.12),("עוד",9.2,9.28),("צבעים",9.4,9.68),("ככל",9.72,10),("שיורדים",10.08,10.4),("עמוק",10.48,11.04),("ובסוף",11.16,11.6),("נשאר",11.76,12.16),("הכחול",12.2,13.28),("איזה",13.4,13.52),("צבע",13.64,13.76),("יש",13.84,13.92),("לים",14,14.24),("אצלכם",14.28,15.04),("כחול",15.12,15.76),("ירוק",15.88,16.32),("או",16.4,16.48),("חום",16.56,16.88),("שלחו",17.36,17.68),("את",17.72,17.76),("זה",17.8,17.84),("למי",17.88,18),("שחושב",18.08,18.48),("שהים",18.56,18.8),("כחול",18.88,19.2),("בגלל",19.24,19.493),("השמיים",19.547,20.64),("בפרק",20.72,21.12),("הבא",21.16,21.84),("איך",21.88,22),("ספינה",22.08,22.56),("שטה",22.64,22.96),("נגד",23.12,23.28),("הרוח",23.32,24)]
G=[];cur=None
for w,s,e in W:
    if cur and s-cur[1]<=0.22: cur[1]=e
    else: cur=[s,e];G.append(cur)
keep=[(max(0,a-.04),b+.08) for a,b in G]
for i in range(1,len(keep)):
    if keep[i][0]<keep[i-1][1]: keep[i]=(keep[i-1][1],keep[i][1])
fc=";".join(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS[a{i}]" for i,(a,b) in enumerate(keep))
fc+=";"+"".join(f"[a{i}]" for i in range(len(keep)))+f"concat=n={len(keep)}:v=0:a=1,atempo={TEMPO}[o]"
subprocess.run(["ffmpeg","-y","-v","error","-i","voix_raw.mp3","-filter_complex",fc,"-map","[o]","-ar","48000","-ac","2","voix.wav"],check=True)
off=0;mp=[]
for a,b in keep: mp.append((a,b,off));off+=b-a
def f(t):
    for a,b,o in mp:
        if a<=t<=b: return (o+t-a)/TEMPO
    for a,b,o in mp:
        if t<a: return o/TEMPO
    return off/TEMPO
out=[(w,round(f(s),2),round(f(e),2)) for w,s,e in W]
print("DUR",off/TEMPO);print(json.dumps(out,ensure_ascii=False))
json.dump(out,open("words_final.json","w"),ensure_ascii=False)
x=subprocess.run(["ffmpeg","-v","error","-i","voix.wav","-f","f32le","-ac","1","-ar","16000","-"],capture_output=True).stdout
a=np.frombuffer(x,dtype=np.float32);n=int(len(a)/16000*30)
r=[float(np.sqrt(np.mean(a[int(i*16000/30):int((i+1)*16000/30)]**2))) for i in range(n)]
m=max(r);json.dump([round(min(1,v/m*1.1),3) for v in r],open("amp.json","w"))
