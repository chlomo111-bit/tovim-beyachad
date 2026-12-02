"""הקפטן מספר 02.12 : למה לספינה יש אור אדום ואור ירוק (feux de navigation)."""
import json
R='tools/bateau_0212/clips'
D=16.22
C={k:{'dir':f'{R}/{k}','fps':30} for k in 'abcd'}
Y=lambda s:f'<span class=y>{s}</span>'
RD=lambda s:f'<span style="color:#FF6B6B">{s}</span>'
GR=lambda s:f'<span style="color:#5CFF9B">{s}</span>'
O=lambda t0,t1,pos,h,np=0:{'t0':t0,'t1':t1,'pos':pos,'html':h,'np':np}
big=lambda s,sz=66,mt=0:f'<div class=box style="font:900 {sz}px/1.1 H;padding:6px 24px;margin-top:{mt}px">{s}</div>'
PILL=lambda s:f'<div class=pill style="margin-top:8px;background:#FFC24B;color:#140c04;font:900 20px/1.2 H">{s}</div>'
TITLE=f'<div class=box style="font:900 30px/1.15 H">למה לספינה יש {RD("אור אדום")} ו{GR("אור ירוק")}? ⚓</div><br>'+PILL('⚓ הקפטן מספר')
END_T=f'<div class=box style="font:900 30px/1.15 H">מחר: למה אי אפשר לעצור<br>{Y("ספינה ענקית")} מיד? 🛑</div><br>'+PILL('⚓ הקפטן מספר')
SEND='<div class=pill style="background:#C792EA;color:#1a0f2a;font:900 24px/1.25 H">📩 שלחו למי שיוצא לשייט</div>'
M=[(0,.95,'למה?',72),(.95,1.7,RD('אדום')+' 🔴',66),(1.7,2.15,GR('ירוק')+' 🟢',66),(2.15,3.0,f'{Y("בלילה")} 🌙',64),(3.0,4.7,f'לאן {Y("פונה")}? 🧭',58),
(4.7,6.1,f'{RD("אדום")} = ⬅️ {Y("שמאל")}',50),(6.1,7.3,f'{GR("ירוק")} = ➡️ {Y("ימין")}',50),
(7.3,8.1,f'רק {RD("אדום")}?',64),(8.1,9.3,f'{Y("צד שמאל")} ⬅️',58),
(9.3,10.3,f'{Y("הפתעה")}! 😮',64),(10.3,10.85,'וגם… 👀',60),(10.85,11.3,f'{RD("אדום")} + {GR("ירוק")}',54),(11.3,12.5,f'{Y("ישר אליכם")}! ⚠️',54),
(12.5,13.7,f'{Y("שלחו")} 📩',68),(13.7,14.4,f'{Y("מחר")}:',70),(14.4,D,f'לעצור? {Y("🛑")}',60)]
ov=[O(0,13.7,'T',TITLE,1),O(13.7,D,'T',END_T,0)]
for a,b,h,sz in M: ov.append(O(a,b,'M',big(h,sz),1 if a==0 else 0))
sub=lambda h:f'<div class=box style="font:900 25px/1.2 H;padding:6px 14px">{h}</div>'
SB=[(0.03,2.12,f'למה לספינה יש<br>{RD("אור אדום")} ו{GR("ירוק")}?'),(2.13,4.72,f'בלילה האורות מספרים<br>לאן הספינה {Y("פונה")}'),(4.73,6.12,f'{RD("אדום")} = הצד<br>{Y("השמאלי")} שלה'),(6.13,7.29,f'{GR("ירוק")} = הצד<br>{Y("הימני")} שלה'),(7.3,9.3,f'רואים רק {RD("אדום")}? אתם רואים<br>את הצד {Y("השמאלי")} שלה'),(9.31,11.3,f'{Y("והפתעה")}: רואים גם<br>{RD("אדום")} וגם {GR("ירוק")}?'),(11.31,12.5,f'היא שטה {Y("ישר אליכם")}!')]
for a,b,h in SB: ov.append(O(a,b,'B',sub(h),1 if a<.1 else 0))
ov.append(O(12.5,D,'B',SEND,1))
cuts=[0,4.1,8.2,12.3,D]
reel={'dur':D,'fps':30,'clips':C,'flash':.3,'novg':0,'vgmax':.3,
 'hits':[.02,4.72,6.14,7.3,9.32,10.93,12.5,13.73],
 'seg':[{'t0':cuts[i],'t1':cuts[i+1],'clip':'abcd'[i],'off':0,'zoom':0} for i in range(4)],'ov':ov}
json.dump(reel,open('reel.json','w'),ensure_ascii=False);print('ok')
