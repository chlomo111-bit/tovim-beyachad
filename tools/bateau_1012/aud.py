import json,subprocess,numpy as np
TEMPO=1.35
W=[("למה",0,.24),("ספינת",.32,.64),("מפרש",.72,1.12),("יכולה",1.2,1.44),("לשוט",1.52,1.84),("נגד",2,2.16),("הרוח",2.2,2.72),("המפרש",3.12,3.68),("הוא",3.72,3.76),("כמו",3.88,4),("כנף",4.08,4.4),("של",4.48,4.56),("מטוס",4.8,5.44),("הרוח",5.48,5.84),("עוברת",5.947,6.24),("עליו",6.28,6.64),("והוא",6.72,6.84),("נמשך",6.88,7.2),("הצידה",7.24,7.68),("והקיל",8.16,8.64),("שמתחת",8.76,9.12),("למים",9.36,9.6),("מונע",9.64,9.92),("ממנה",9.96,10.24),("להחליק",10.32,11.04),("אז",11.12,11.2),("הכוח",11.24,11.68),("הופך",11.733,11.92),("לתנועה",12.04,12.4),("קדימה",12.48,13),("והפתעה",13.2,14.16),("היא",14.187,14.24),("לא",14.28,14.32),("יכולה",14.4,14.64),("לכוון",14.68,15.04),("ישר",15.2,15.44),("אל",15.48,15.52),("הרוח",15.56,16.16),("אז",16.24,16.32),("היא",16.347,16.4),("שטה",16.52,16.68),("בזיגזג",16.72,17.36),("הייתם",17.76,18.08),("מעזים",18.16,18.48),("לשוט",18.52,18.8),("נגד",18.92,19.04),("הרוח",19.173,19.52),("שלחו",19.84,20.16),("למי",20.2,20.32),("שחושב",20.4,20.8),("שמפרש",20.92,21.36),("רק",21.44,21.52),("נדחף",21.64,22),("מהרוח",22.12,22.64),("בפרק",23.12,23.52),("הבא",23.56,24.32),("למה",24.4,24.64),("הים",24.72,24.96),("מלוח",25.08,25.76)]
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
