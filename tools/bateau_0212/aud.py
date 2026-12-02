import json,subprocess,numpy as np
TEMPO=1.18
W=[('למה', 0.12, 0.28), ('לספינה', 0.32, 0.76), ('יש', 0.82, 1), ('אור', 1.02, 1.16), ('אדום', 1.2, 1.66), ('ואור', 1.76, 2.06), ('ירוק', 2.12, 2.5), ('בלילה', 3.08, 3.66), ('האורות', 3.68, 4.059), ('האלה', 4.1, 4.28), ('מספרים', 4.32, 4.76), ('לכם', 4.8, 5.08), ('לאן', 5.12, 5.34), ('הספינה', 5.36, 5.76), ('פונה', 5.82, 6.06), ('אדום', 6.6, 6.98), ('זה', 7.24, 7.3), ('הצד', 7.32, 7.54), ('השמאלי', 7.58, 7.96), ('שלה', 8.039, 8.22), ('ירוק', 8.68, 9.2), ('הצד', 9.26, 9.52), ('הימני', 9.54, 9.94), ('רואים', 10.54, 10.76), ('רק', 10.8, 10.94), ('אדום', 11, 11.26), ('אתם', 11.74, 11.92), ('רואים', 11.96, 12.12), ('את', 12.16, 12.24), ('הצד', 12.26, 12.48), ('השמאלי', 12.52, 12.88), ('שלה', 12.94, 13.16), ('וההפתעה', 13.78, 14.3), ('רואים', 14.86, 15.14), ('גם', 15.22, 15.36), ('אדום', 15.42, 15.7), ('וגם', 15.78, 16.079), ('ירוק', 16.12, 16.46), ('היא', 16.82, 16.94), ('שטה', 17, 17.24), ('ישר', 17.28, 17.62), ('אליכם', 17.66, 18.14), ('שלחו', 18.46, 18.72), ('למי', 18.76, 18.92), ('שיוצא', 18.98, 19.22), ('לשייט', 19.26, 19.74), ('מחר', 20.58, 20.94), ('למה', 21.7, 21.92), ('אי', 21.96, 22.02), ('אפשר', 22.06, 22.34), ('לעצור', 22.38, 22.78), ('ספינה', 22.86, 23.14), ('ענקית', 23.16, 23.6), ('מיד', 23.68, 24.08)]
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
