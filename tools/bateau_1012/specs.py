"""הקפטן מספר 10.12 : איך ספינה שטה נגד הרוח ? (voile = aile, quille, zigzag)."""
import json
R='tools/bateau_1012/clips'
D=17.87
C={k:{'dir':f'{R}/{k}','fps':30} for k in 'abcdef'}
Y=lambda s:f'<span class=y>{s}</span>'
O=lambda t0,t1,pos,h,np=0:{'t0':t0,'t1':t1,'pos':pos,'html':h,'np':np}
big=lambda s,sz=66,mt=0:f'<div class=box style="font:900 {sz}px/1.1 H;padding:6px 24px;margin-top:{mt}px">{s}</div>'
PILL=lambda s:f'<div class=pill style="margin-top:8px;background:#FFC24B;color:#140c04;font:900 20px/1.2 H">{s}</div>'
TITLE=f'<div class=box style="font:900 32px/1.15 H">למה ספינת מפרש שטה<br>{Y("נגד הרוח")}? ⛵</div><br>'+PILL('⚓ הקפטן מספר')
END_T=f'<div class=box style="font:900 30px/1.15 H">בפרק הבא:<br>למה הים {Y("מלוח")}? 🧂</div><br>'+PILL('⚓ הקפטן מספר')
SEND='<div class=pill style="background:#C792EA;color:#1a0f2a;font:900 24px/1.25 H">📩 שלחו למי שחושב<br>שמפרש רק נדחף</div>'
M=[(0,1.1,f'למה {Y("מפרש")}? ⛵',64),(1.12,2.08,f'נגד ה{Y("רוח")}? 🌬️',60),(2.1,2.78,f'ה{Y("מפרש")}',64),(2.8,3.74,f'כמו {Y("כנף")} ✈️',62),
(3.75,4.66,f'הרוח {Y("עוברת")}',58),(4.68,5.46,f'נמשך {Y("הצידה")}',58),(5.48,6.47,f'ה{Y("קיל")} ⚓',66),(6.48,7.56,f'לא {Y("מחליקה")}',56),
(7.58,8.5,f'הכוח {Y("הופך")}',58),(8.52,9.12,f'{Y("קדימה")}! ➡️',62),(9.13,9.88,f'{Y("הפתעה")}! 😮',64),(9.9,10.58,f'לא {Y("יכולה")}',62),(10.6,11.35,f'ישר אל ה{Y("רוח")} ❌',52),
(11.36,12.27,f'{Y("זיגזג")}! ⚡',66),(12.28,13.65,f'הייתם {Y("מעזים")}?',58),(13.68,15.8,SEND,0),(15.85,16.78,f'{Y("בפרק")} הבא:',60),(16.8,D,f'למה הים {Y("מלוח")}? 🧂',50)]
ov=[O(0,15.8,'T',TITLE,1),O(15.8,D,'T',END_T,0)]
for a,b,h,sz in M:
    ov.append(O(a,b,'M',h if h.startswith('<div class=pill') else big(h,sz),1 if a==0 else 0))
sub=lambda h:f'<div class=box style="font:900 25px/1.2 H;padding:6px 14px">{h}</div>'
SB=[(0.0,2.08,f'למה ספינת מפרש יכולה<br>לשוט {Y("נגד הרוח")}?'),(2.1,3.74,f'המפרש הוא כמו {Y("כנף")}<br>של מטוס'),(3.75,5.46,f'הרוח עוברת עליו,<br>והוא נמשך {Y("הצידה")}'),(5.48,7.56,f'והקיל שמתחת למים<br>מונע ממנה {Y("להחליק")}'),(7.58,9.12,f'אז הכוח הופך<br>לתנועה {Y("קדימה")}'),
(9.13,11.35,f'והפתעה: היא לא יכולה<br>לכוון ישר אל {Y("הרוח")}'),(11.36,12.27,f'אז היא שטה {Y("בזיגזג")}!'),(12.28,13.65,f'הייתם {Y("מעזים")} לשוט<br>נגד הרוח?'),(13.68,15.8,f'שלחו למי שחושב שמפרש<br>רק נדחף מהרוח'),(15.85,D,f'בפרק הבא: למה הים {Y("מלוח")}?')]
for a,b,h in SB: ov.append(O(a,b,'B',sub(h),1 if a<.1 else 0))
cuts=[0,2.95,5.9,8.85,11.8,14.75,D]
reel={'dur':D,'fps':30,'clips':C,'flash':.3,'novg':0,'vgmax':.3,
 'hits':[.02,2.1,2.8,3.75,5.48,7.58,9.13,9.9,11.36,12.28,13.68,15.85],
 'seg':[{'t0':cuts[i],'t1':cuts[i+1],'clip':'abcdef'[i],'off':0,'zoom':0} for i in range(6)],'ov':ov}
json.dump(reel,open('reel.json','w'),ensure_ascii=False);print('ok')
