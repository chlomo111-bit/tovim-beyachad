"""הקפטן מספר 03.12 : למה אי אפשר לעצור ספינה ענקית מיד (distance d'arrêt)."""
import json
R='tools/bateau_0312/clips'
D=17.1
C={k:{'dir':f'{R}/{k}','fps':30} for k in 'abcd'}
Y=lambda s:f'<span class=y>{s}</span>'
RD=lambda s:f'<span style="color:#FF6B6B">{s}</span>'
O=lambda t0,t1,pos,h,np=0:{'t0':t0,'t1':t1,'pos':pos,'html':h,'np':np}
big=lambda s,sz=66,mt=0:f'<div class=box style="font:900 {sz}px/1.1 H;padding:6px 24px;margin-top:{mt}px">{s}</div>'
PILL=lambda s:f'<div class=pill style="margin-top:8px;background:#FFC24B;color:#140c04;font:900 20px/1.2 H">{s}</div>'
TITLE=f'<div class=box style="font:900 30px/1.15 H">למה אי אפשר לעצור<br>{Y("ספינה ענקית")} מיד? 🛑</div><br>'+PILL('⚓ הקפטן מספר')
END_T=f'<div class=box style="font:900 30px/1.15 H">בפרק הבא: למה ספינה<br>משאירה {Y("פס לבן")} מאחוריה? 🌊</div><br>'+PILL('⚓ הקפטן מספר')
SEND='<div class=pill style="background:#C792EA;color:#1a0f2a;font:900 24px/1.25 H">📩 שלחו למי שיוצא לשייט</div>'
M=[(0,.8,'למה?',72),(.8,1.17,'לעצור',66),(1.17,1.78,f'{Y("ספינה ענקית")}',54),(1.8,2.62,f'{RD("אין")} בלמים 🚫',56),
(2.63,3.26,'להאט…',62),(3.26,4.45,f'{Y("מנוע")} אחורה ⬅️',54),(4.46,5.35,f'{Y("משקל")} עצום ⚖️',54),(5.4,6.55,f'ממשיך {Y("קדימה")} ➡️',54),
(6.6,7.12,f'{Y("הפתעה")}! 😮',64),(7.14,8.15,f'{Y("התקן")} בינלאומי',52),(8.17,9.15,f'אמורה {Y("לעצור")}',58),(9.2,10.5,f'{Y("15")} אורכים 📏',60),
(10.54,12.0,f'ספינה של {Y("350")} מטר',48),(12.06,13.28,f'{Y("5+")} ק״מ! 😱',64),
(13.31,14.47,f'{Y("שלחו")} 📩',68),(14.49,15.12,f'{Y("בפרק")} הבא:',60),(15.14,D,f'פס {Y("לבן")}? 🌊',62)]
ov=[O(0,13.3,'T',TITLE,1),O(13.3,D,'T',END_T,0)]
for a,b,h,sz in M: ov.append(O(a,b,'M',big(h,sz),1 if a==0 else 0))
sub=lambda h:f'<div class=box style="font:900 25px/1.2 H;padding:6px 14px">{h}</div>'
SB=[(0.0,1.79,f'למה אי אפשר לעצור<br>ספינה ענקית {Y("מיד")}?'),(1.8,2.62,f'כי {RD("אין")} לה {Y("בלמים")}'),(2.63,4.45,f'כדי להאט, מסובבים<br>את ה{Y("מנוע")} {Y("אחורה")}'),(4.46,6.58,f'אבל המשקל {Y("העצום")} שלה<br>ממשיך לדחוף קדימה'),(6.6,7.13,f'{Y("וההפתעה")}:'),(7.14,10.52,f'לפי התקן הבינלאומי ספינה אמורה<br>לעצור בתוך כ-{Y("15 אורכים")} שלה'),(10.54,13.28,f'בספינה של {Y("350 מטר")} זה<br>יותר מ-{Y("5 קילומטרים")}!')]
for a,b,h in SB: ov.append(O(a,b,'B',sub(h),1 if a<.1 else 0))
ov.append(O(13.3,D,'B',SEND,1))
cuts=[0,4.3,8.6,12.9,D]
reel={'dur':D,'fps':30,'clips':C,'flash':.3,'novg':0,'vgmax':.3,
 'hits':[.02,1.8,3.3,6.6,8.8,12.06,13.31,14.49],
 'seg':[{'t0':cuts[i],'t1':cuts[i+1],'clip':'abcd'[i],'off':0,'zoom':0} for i in range(4)],'ov':ov}
json.dump(reel,open('reel.json','w'),ensure_ascii=False);print('ok')
