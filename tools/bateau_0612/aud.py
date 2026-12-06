import json,subprocess,numpy as np
TEMPO=1.25
W=[('למה', 0, 0.24), ('ספינה', 0.32, 0.64), ('משאירה', 0.76, 1.04), ('פס', 1.12, 1.36), ('לבן', 1.52, 1.68), ('מאחוריה', 1.76, 2.32), ('כי', 2.72, 2.8), ('המדחף', 2.84, 3.28), ('והגוף', 3.4, 3.68), ('שלה', 3.76, 4), ('מערבלים', 4.08, 4.48), ('את', 4.56, 4.64), ('המים', 4.68, 5.04), ('ומכניסים', 5.12, 5.52), ('לתוכם', 5.6, 5.92), ('אוויר', 6, 6.56), ('ונוצרות', 6.64, 7.12), ('המון', 7.16, 7.44), ('בועות', 7.52, 7.76), ('קטנות', 7.88, 8.32), ('הבועות', 8.72, 9.12), ('כמעט', 9.2, 9.52), ('לא', 9.56, 9.6), ('סופגות', 9.72, 10.08), ('אור', 10.2, 10.48), ('ולכן', 10.6, 10.96), ('הן', 11.04, 11.147), ('נראות', 11.173, 11.44), ('לבנות', 11.52, 12), ('והפתעה', 12.48, 13.44), ('הספינה', 13.48, 13.84), ('כבר', 13.88, 14.08), ('רחוקה', 14.16, 14.72), ('והפס', 14.84, 15.2), ('הלבן', 15.28, 15.52), ('נשאר', 15.6, 15.92), ('בים', 16.08, 16.24), ('עוד', 16.32, 16.4), ('כעשר', 16.52, 16.88), ('דקות', 16.96, 17.44), ('שלחו', 17.92, 18.16), ('למי', 18.24, 18.4), ('שיוצא', 18.48, 18.72), ('לשייט', 18.8, 19.36), ('בפרק', 19.92, 20.32), ('הבא', 20.36, 21.04), ('למה', 21.12, 21.36), ('ספינה', 21.4, 21.68), ('ענקית', 21.84, 22.24), ('לא', 22.32, 22.4), ('יכולה', 22.48, 22.72), ('לפנות', 22.8, 23.12), ('מהר', 23.24, 23.84)]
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
