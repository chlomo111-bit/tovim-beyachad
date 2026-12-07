import json,subprocess,numpy as np
TEMPO=1.34
W=[("למה",0,.24),("ספינה",.32,.64),("ענקית",.8,1.2),("לא",1.24,1.28),("יכולה",1.36,1.6),("לפנות",1.68,2),("מהר",2.12,2.48),("כי",2.88,3.04),("היא",3.067,3.12),("כבדה",3.2,3.6),("מאוד",3.68,4.48),("גם",4.56,4.64),("כשמסובבים",4.68,5.36),("את",5.4,5.44),("ההגה",5.48,5.84),("עד",5.92,6),("הסוף",6.08,6.64),("המשקל",6.68,7.04),("שלה",7.12,7.28),("ממשיך",7.32,7.68),("לדחוף",7.72,8),("אותה",8.08,8.24),("ישר",8.4,8.64),("קדימה",8.76,9.4),("והפתעה",9.68,10.72),("לפי",10.8,10.96),("התקן",11,11.28),("הבינלאומי",11.36,12.24),("מעגל",12.36,12.64),("הפנייה",12.72,12.96),("של",13.04,13.12),("ספינה",13.2,13.68),("לא",13.76,13.92),("אמור",14,14.16),("לעבור",14.24,14.56),("כחמישה",14.64,15.12),("אורכים",15.2,15.6),("של",15.68,15.76),("עצמה",15.96,16.44),("בספינה",16.72,17.12),("של",17.2,17.28),("300",17.36,17.52),("מטר",17.6,18.4),("זה",18.48,18.56),("עד",18.64,18.72),("קילומטר",18.8,19.36),("וחצי",19.52,20),("שלחו",20.56,20.8),("למי",20.88,21.04),("שיוצא",21.12,21.36),("לשייט",21.44,22),("בפרק",22.4,22.8),("הבא",22.84,23.52),("למה",23.6,23.84),("הים",23.92,24.24),("כחול",24.32,24.99)]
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
