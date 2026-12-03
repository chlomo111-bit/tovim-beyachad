import json,subprocess,numpy as np
TEMPO=1.4
W=[('למה', 0, 0.2), ('אי', 0.24, 0.36), ('אפשר', 0.4, 0.68), ('לעצור', 0.72, 1.04), ('ספינה', 1.12, 1.52), ('ענקית', 1.64, 1.92), ('מיד', 2.12, 2.4), ('כי', 2.72, 2.88), ('אין', 2.96, 3.04), ('לה', 3.12, 3.2), ('בלמים', 3.28, 3.76), ('כדי', 4.16, 4.4), ('להאט', 4.52, 4.96), ('מסובבים', 5.04, 5.44), ('את', 5.48, 5.52), ('המנוע', 5.6, 5.92), ('אחורה', 6.04, 6.64), ('אבל', 6.72, 6.8), ('המשקל', 6.84, 7.28), ('העצום', 7.32, 7.68), ('שלה', 7.76, 8), ('ממשיך', 8.04, 8.4), ('לדחוף', 8.44, 8.72), ('אותה', 8.8, 8.92), ('קדימה', 8.96, 9.6), ('וההפתעה', 9.84, 10.48), ('לפי', 10.96, 11.2), ('התקן', 11.24, 11.52), ('הבינלאומי', 11.56, 12.32), ('ספינה', 12.4, 12.72), ('אמורה', 12.8, 13.04), ('לעצור', 13.08, 13.44), ('בתוך', 13.52, 13.76), ('כחמש', 13.84, 14.24), ('עשרה', 14.32, 14.48), ('אורכים', 14.56, 14.96), ('של', 15.04, 15.12), ('עצמה', 15.32, 15.6), ('בספינה', 16, 16.48), ('של', 16.52, 16.56), ('שלוש', 16.64, 16.88), ('מאות', 16.96, 17.04), ('חמישים', 17.12, 17.44), ('מטר', 17.52, 18.08), ('זה', 18.12, 18.16), ('יותר', 18.32, 18.48), ('מחמישה', 18.6, 18.96), ('קילומטרים', 19.04, 19.76), ('שלחו', 20.4, 20.72), ('למי', 20.76, 20.96), ('שיוצא', 21.04, 21.28), ('לשייט', 21.36, 21.92), ('בפרק', 22.4, 22.8), ('הבא', 22.84, 23.2), ('למה', 23.6, 23.76), ('ספינה', 23.84, 24.16), ('משאירה', 24.28, 24.64), ('פס', 24.72, 24.96), ('לבן', 25.12, 25.28), ('מאחוריה', 25.4, 26.16)]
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
