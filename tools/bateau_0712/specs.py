"""הקפטן מספר 07.12 : למה ספינה ענקית לא יכולה לפנות מהר ? (cercle de giration <= 5 longueurs ; 300 m -> 1,5 km)."""
import json
R='tools/bateau_0712/clips'
D=17.75
C={k:{'dir':f'{R}/{k}','fps':30} for k in 'abcd'}
Y=lambda s:f'<span class=y>{s}</span>'
O=lambda t0,t1,pos,h,np=0:{'t0':t0,'t1':t1,'pos':pos,'html':h,'np':np}
big=lambda s,sz=66,mt=0:f'<div class=box style="font:900 {sz}px/1.1 H;padding:6px 24px;margin-top:{mt}px">{s}</div>'
PILL=lambda s:f'<div class=pill style="margin-top:8px;background:#FFC24B;color:#140c04;font:900 20px/1.2 H">{s}</div>'
TITLE=f'<div class=box style="font:900 30px/1.15 H">למה ספינה ענקית לא<br>יכולה {Y("לפנות מהר")}? 🚢</div><br>'+PILL('⚓ הקפטן מספר')
END_T=f'<div class=box style="font:900 30px/1.15 H">בפרק הבא:<br>למה הים {Y("כחול")}? 🌊</div><br>'+PILL('⚓ הקפטן מספר')
SEND='<div class=pill style="background:#C792EA;color:#1a0f2a;font:900 24px/1.25 H">📩 שלחו למי שיוצא לשייט</div>'
M=[(0,.9,'למה?',72),(.9,1.94,f'לפנות {Y("מהר")}?',60),(1.94,3.19,f'ספינה {Y("כבדה")} ⚖️',56),(3.19,4.33,f'{Y("הגה")} 🛞',66),(4.33,5.5,f'עד {Y("הסוף")}',64),
(5.5,6.9,f'ממשיכה {Y("ישר")} ➡️',56),(6.9,7.7,f'{Y("הפתעה")}! 😮',64),(7.73,8.9,f'{Y("התקן")} 📜',64),(8.9,10.3,f'מעגל {Y("פנייה")} 🔄',56),
(10.3,10.98,f'לא יותר מ-',54),(10.98,12.0,f'{Y("5")} אורכים 🚢',60),(12.03,13.3,f'300 {Y("מטר")}',64),(13.34,14.55,f'קילומטר {Y("וחצי")}! 🤯',52),
(14.57,15.7,f'{Y("שלחו")} 📩',68),(15.73,16.6,f'{Y("בפרק")} הבא:',60),(16.63,D,f'הים {Y("כחול")}? 🌊',58)]
ov=[O(0,15.0,'T',TITLE,1),O(15.0,D,'T',END_T,0)]
for a,b,h,sz in M: ov.append(O(a,b,'M',big(h,sz),1 if a==0 else 0))
sub=lambda h:f'<div class=box style="font:900 25px/1.2 H;padding:6px 14px">{h}</div>'
SB=[(0.0,1.94,f'למה ספינה ענקית לא<br>יכולה {Y("לפנות")} מהר?'),(1.94,3.19,f'כי היא {Y("כבדה")} מאוד'),(3.19,4.78,f'גם כשמסובבים את<br>ההגה {Y("עד הסוף")}'),(4.78,6.9,f'המשקל שלה ממשיך לדחוף<br>אותה {Y("ישר")} קדימה'),(6.9,7.72,f'{Y("והפתעה")}:'),
(7.73,12.0,f'לפי התקן הבינלאומי, מעגל הפנייה לא<br>אמור לעבור כ-{Y("5 אורכים")} של הספינה'),(12.03,14.55,f'בספינה של {Y("300 מטר")}<br>זה עד {Y("קילומטר וחצי")}!')]
for a,b,h in SB: ov.append(O(a,b,'B',sub(h),1 if a<.1 else 0))
ov.append(O(14.57,D,'B',SEND,1))
cuts=[0,4.45,8.9,13.35,D]
reel={'dur':D,'fps':30,'clips':C,'flash':.3,'novg':0,'vgmax':.3,
 'hits':[.02,1.94,3.19,6.9,8.9,10.6,13.34,14.57],
 'seg':[{'t0':cuts[i],'t1':cuts[i+1],'clip':'abcd'[i],'off':0,'zoom':0} for i in range(4)],'ov':ov}
json.dump(reel,open('reel.json','w'),ensure_ascii=False);print('ok')
