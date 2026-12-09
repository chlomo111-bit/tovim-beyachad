"""הקפטן מספר 09.12 : למה הים כחול ? (l'eau absorbe le rouge ; pas le ciel)."""
import json
R='tools/bateau_0912/clips'
D=17.78
C={k:{'dir':f'{R}/{k}','fps':30} for k in 'abcd'}
Y=lambda s:f'<span class=y>{s}</span>'
O=lambda t0,t1,pos,h,np=0:{'t0':t0,'t1':t1,'pos':pos,'html':h,'np':np}
big=lambda s,sz=66,mt=0:f'<div class=box style="font:900 {sz}px/1.1 H;padding:6px 24px;margin-top:{mt}px">{s}</div>'
PILL=lambda s:f'<div class=pill style="margin-top:8px;background:#FFC24B;color:#140c04;font:900 20px/1.2 H">{s}</div>'
TITLE=f'<div class=box style="font:900 34px/1.15 H">למה הים {Y("כחול")}? 🌊</div><br>'+PILL('⚓ הקפטן מספר')
END_T=f'<div class=box style="font:900 30px/1.15 H">בפרק הבא:<br>איך שטים נגד ה{Y("רוח")}? ⛵</div><br>'+PILL('⚓ הקפטן מספר')
SEND='<div class=pill style="background:#C792EA;color:#1a0f2a;font:900 24px/1.25 H">📩 שלחו למי שחושב שזה השמיים</div>'
M=[(0,.9,f'למה {Y("כחול")}? 🌊',64),(.92,1.84,f'רבים {Y("חושבים")}',60),(1.85,2.78,f'בגלל ה{Y("שמיים")}? ☁️',54),(2.8,3.58,f'{Y("הפתעה")}! 😮',64),(3.6,4.26,f'זה {Y("לא")} נכון ❌',56),
(4.28,5.1,f'המים {Y("עצמם")}',60),(5.11,6.14,f'בולעים {Y("אדום")} 🔴',56),(6.15,8.1,f'עוד {Y("צבעים")} נעלמים',50),(8.12,9.8,f'נשאר {Y("כחול")} 🔵',58),
(9.85,11.15,f'איזה {Y("צבע")}? 🤔',60),(11.17,11.74,f'{Y("כחול")} 🔵',62),(11.75,12.14,f'{Y("ירוק")} 🟢',62),(12.15,12.6,f'או {Y("חום")} 🟤',62),
(12.62,15.18,SEND,0),(15.2,16.1,f'{Y("בפרק")} הבא:',60),(16.1,D,f'נגד ה{Y("רוח")}? 🌬️',56)]
ov=[O(0,15.1,'T',TITLE,1),O(15.1,D,'T',END_T,0)]
for a,b,h,sz in M:
    ov.append(O(a,b,'M',h if h.startswith('<div class=pill') else big(h,sz),1 if a==0 else 0))
sub=lambda h:f'<div class=box style="font:900 25px/1.2 H;padding:6px 14px">{h}</div>'
SB=[(0.0,.91,f'למה הים {Y("כחול")}?'),(.92,2.78,f'רבים חושבים שזה בגלל {Y("השמיים")}'),(2.8,4.26,f'{Y("והפתעה")}: זה לא נכון!'),(4.28,6.14,f'המים עצמם בולעים את<br>האור {Y("האדום")}'),
(6.15,9.8,f'ואחריו עוד צבעים ככל שיורדים<br>עמוק, ובסוף נשאר {Y("הכחול")}'),(9.85,12.6,f'איזה צבע יש לים אצלכם:<br>כחול, ירוק או {Y("חום")}?'),(12.62,15.18,f'שלחו את זה למי שחושב שהים<br>כחול בגלל השמיים'),(15.2,D,f'בפרק הבא: איך ספינה שטה<br>נגד ה{Y("רוח")}?')]
for a,b,h in SB: ov.append(O(a,b,'B',sub(h),1 if a<.1 else 0))
cuts=[0,4.45,8.9,13.35,D]
reel={'dur':D,'fps':30,'clips':C,'flash':.3,'novg':0,'vgmax':.3,
 'hits':[.02,2.8,3.6,5.11,6.18,8.12,9.85,10.6,11.17,12.62,15.2],
 'seg':[{'t0':cuts[i],'t1':cuts[i+1],'clip':'abcd'[i],'off':0,'zoom':0} for i in range(4)],'ov':ov}
json.dump(reel,open('reel.json','w'),ensure_ascii=False);print('ok')
