cd /home/claude/tovim-beyachad
export AMP=tools/bateau_0612/amp.json DSF=1.2 FPS=30
C=tools/bateau_0612/clips
mkdir -p $C
TOFF=0 DUR=4.5 python3 tools/bateau_0612/film.py /root/three3 $C/a > $C/a.log 2>&1 &
TOFF=4.4 DUR=4.5 python3 tools/bateau_0612/film.py /root/three3 $C/b > $C/b.log 2>&1 &
TOFF=8.8 DUR=4.5 python3 tools/bateau_0612/film.py /root/three3 $C/c > $C/c.log 2>&1 &
TOFF=13.2 DUR=4.7 python3 tools/bateau_0612/film.py /root/three3 $C/d > $C/d.log 2>&1 &
wait
echo ALLDONE > $C/done
