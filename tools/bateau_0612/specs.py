"""הקפטן מספר 06.12 : למה ספינה משאירה פס לבן מאחוריה ? (sillage = bulles d'air, visible ~10 min)."""
import json
R='tools/bateau_0612/clips'
D=17.9
C={k:{'dir':f'{R}/{k}','fps':30} for k in 'abcd'}
Y=lambda s:f'<span class=y>{s}</span>'
O=lambda t0,t1,pos,h,np=0:{'t0':t0,'t1':t1,'pos':pos,'html':h,'np':np}
big=lambda s,sz=66,mt=0:f'<div class=box style="font:900 {sz}px/1.1 H;padding:6px 24px;margin-top:{mt}px">{s}</div>'
PILL=lambda s:f'<div class=pill style="margin-top:8px;background:#FFC24B;color:#140c04;font:900 20px/1.2 H">{s}</div>'
TITLE=f'<div class=box style="font:900 30px/1.15 H">למה ספינה משאירה<br>{Y("פס לבן")} מאחוריה? 🌊</div><br>'+PILL('⚓ הקפטן מספר')
END_T=f'<div class=box style="font:900 30px/1.15 H">בפרק הבא: למה ספינה ענקית<br>לא יכולה {Y("לפנות מהר")}? ↩️</div><br>'+PILL('⚓ הקפטן מספר')
SEND='<div class=pill style="background:#C792EA;color:#1a0f2a;font:900 24px/1.25 H">📩 שלחו למי שיוצא לשייט</div>'
M=[(0,.9,'למה?',72),(.9,1.94,f'פס {Y("לבן")}',64),(1.95,3.03,f'{Y("מדחף")} 🌀',60),(3.04,4.2,'מערבלים 💦',54),(4.21,5.08,f'{Y("אוויר")} 💨',66),
(5.09,6.5,f'המון {Y("בועות")} 🫧',56),(6.53,8.02,f'לא סופגות {Y("אור")}',50),(8.03,9.2,f'נראות {Y("לבנות")} ⚪',58),
(9.25,10.04,f'{Y("הפתעה")}! 😮',64),(10.05,11.1,f'הספינה {Y("רחוקה")} 🚢',50),(11.14,12.1,f'הפס {Y("נשאר")}!',62),(12.13,13.28,f'כ-{Y("10")} דקות ⏳',60),
(13.31,14.5,f'{Y("שלחו")} 📩',68),(14.56,15.5,f'{Y("בפרק")} הבא:',60),(15.52,D,f'ספינה {Y("ענקית")}… ↩️',54)]
ov=[O(0,13.3,'T',TITLE,1),O(13.3,D,'T',END_T,0)]
for a,b,h,sz in M: ov.append(O(a,b,'M',big(h,sz),1 if a==0 else 0))
sub=lambda h:f'<div class=box style="font:900 25px/1.2 H;padding:6px 14px">{h}</div>'
SB=[(0.0,1.94,f'למה ספינה משאירה<br>פס {Y("לבן")} מאחוריה?'),(1.95,5.08,f'כי המדחף והגוף מערבלים את<br>המים ומכניסים {Y("אוויר")}'),(5.09,6.52,f'ונוצרות המון {Y("בועות")} קטנות'),(6.53,9.2,f'הבועות כמעט לא סופגות אור,<br>ולכן הן נראות {Y("לבנות")}'),(9.25,10.04,f'{Y("והפתעה")}:'),(10.05,13.28,f'הספינה כבר רחוקה, והפס הלבן<br>נשאר בים עוד כ-{Y("10 דקות")}!')]
for a,b,h in SB: ov.append(O(a,b,'B',sub(h),1 if a<.1 else 0))
ov.append(O(13.3,D,'B',SEND,1))
cuts=[0,4.4,8.8,13.2,D]
reel={'dur':D,'fps':30,'clips':C,'flash':.3,'novg':0,'vgmax':.3,
 'hits':[.02,1.95,5.09,8.03,9.25,12.13,13.31,14.56],
 'seg':[{'t0':cuts[i],'t1':cuts[i+1],'clip':'abcd'[i],'off':0,'zoom':0} for i in range(4)],'ov':ov}
json.dump(reel,open('reel.json','w'),ensure_ascii=False);print('ok')
