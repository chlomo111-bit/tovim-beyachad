cd /home/claude/tovim-beyachad
export AMP=tools/bateau_3011/amp.json DSF=1.2 FPS=30
C=tools/bateau_3011/clips
mkdir -p $C
TOFF=0 DUR=5.8 python3 tools/bateau_3011/film.py /root/three3 $C/a > $C/a.log 2>&1 &
TOFF=5.7 DUR=5.8 python3 tools/bateau_3011/film.py /root/three3 $C/b > $C/b.log 2>&1 &
TOFF=11.4 DUR=5.8 python3 tools/bateau_3011/film.py /root/three3 $C/c > $C/c.log 2>&1 &
TOFF=17.1 DUR=5.8 python3 tools/bateau_3011/film.py /root/three3 $C/d > $C/d.log 2>&1 &
wait
echo ALLDONE > $C/done
