import json,subprocess,numpy as np
TEMPO=1.35
W=[('למה', 0.12, 0.32), ('ספינה', 0.38, 0.76), ('לא', 0.8, 0.9), ('מתהפכת', 0.94, 1.48), ('בסערה', 1.52, 2.02), ('כשגל', 2.62, 2.98), ('מטה', 3.02, 3.28), ('אותה', 3.3, 3.6), ('המים', 3.92, 4.24), ('והמשקל', 4.3, 4.76), ('שלה', 4.82, 5), ('ביחד', 5.06, 5.56), ('מחזירים', 5.62, 6.02), ('אותה', 6.04, 6.2), ('ישר', 6.26, 6.66), ('הסוד', 7.24, 7.66), ('הדבר', 8.32, 8.6), ('הכי', 8.66, 8.96), ('כבד', 9.02, 9.42), ('נמצא', 9.48, 9.78), ('למטה', 9.82, 10.42), ('בתחתית', 10.5, 11.04), ('וההפתעה', 11.6, 12.12), ('אותו', 12.72, 12.98), ('משקל', 13.04, 13.32), ('בדיוק', 13.36, 13.86), ('אבל', 14.1, 14.26), ('למעלה', 14.28, 14.78), ('על', 14.84, 14.9), ('הסיפון', 14.96, 15.42), ('ובסערה', 15.82, 16.62), ('היא', 16.66, 16.78), ('עלולה', 16.8, 17.04), ('להתהפך', 17.08, 17.62), ('בספינות', 18.2, 18.58), ('אמיתיות', 18.62, 19.26), ('שמים', 19.34, 19.54), ('את', 19.58, 19.64), ('הכבד', 19.7, 20.08), ('למטה', 20.14, 20.58), ('איפה', 21.32, 21.48), ('אתם', 21.52, 21.8), ('שמים', 21.86, 22.08), ('את', 22.12, 22.2), ('התיק', 22.24, 22.46), ('הכבד', 22.52, 22.84), ('בסירה', 22.88, 23.28), ('שלחו', 23.8, 24.04), ('למי', 24.1, 24.26), ('שיוצא', 24.3, 24.58), ('לשייט', 24.62, 25.06), ('מחר', 25.78, 26.22), ('למה', 26.76, 26.92), ('לספינה', 26.96, 27.44), ('יש', 27.52, 27.74), ('אור', 27.78, 27.94), ('אדום', 27.98, 28.44), ('ואור', 28.52, 28.76), ('ירוק', 28.82, 29.2)]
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
