import json,subprocess,numpy as np
TEMPO=1.12
W=[("למה",0,.2),("ספינת",.24,.667),("פלדה",.72,.96),("ענקית",1.04,1.44),("צפה",1.52,2.32),("ומסמר",2.56,3.04),("קטן",3.12,3.44),("שוקע",3.6,4),("הסוד",4.4,5.16),("בתוך",5.44,5.68),("הספינה",5.72,6.16),("יש",6.24,6.32),("בעיקר",6.4,6.72),("אוויר",6.8,7.2),("היא",7.52,7.6),("דוחקת",7.64,8),("הצידה",8.04,8.4),("מים",8.56,8.72),("שמשקלם",8.88,9.28),("כמשקלה",9.32,10.16),("והמים",10.28,10.64),("דוחפים",10.68,11.04),("אותה",11.12,11.253),("למעלה",11.307,11.76),("והפתעה",12.08,13.04),("פלדה",13.16,13.44),("כבדה",13.52,13.84),("בערך",13.92,14.16),("פי",14.24,14.4),("שמונה",14.52,14.88),("מהמים",14.96,15.44),("אבל",15.84,16),("אם",16.04,16.08),("הדופן",16.16,16.48),("נפתחת",16.72,17.04),("והמים",17.12,17.52),("נכנסים",17.56,17.92),("במקום",18,18.32),("האוויר",18.36,19.04),("הספינה",19.08,19.44),("שוקעת",19.56,20.08),("ומה",20.56,20.72),("יקרה",20.84,20.987),("אם",21.013,21.04),("נעמיס",21.12,21.44),("עליה",21.52,21.68),("יותר",21.84,22),("מדי",22.2,22.48),("שלחו",23.04,23.28),("למי",23.36,23.52),("שיוצא",23.6,23.84),("לשייט",23.92,24.4),("מחר",24.96,25.76),("הקו",25.84,26.24),("שעל",26.32,26.56),("כל",26.64,26.72),("ספינה",26.8,27.44)]
G=[];cur=None
for w,s,e in W:
    if cur and s-cur[1]<=0.30: cur[1]=e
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
