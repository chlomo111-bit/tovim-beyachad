cd /home/claude/tovim-beyachad
export AMP=tools/bateau_1012/amp.json DSF=1.2 FPS=30
C=tools/bateau_1012/clips
rm -rf $C; mkdir -p $C
run(){ n=$1; off=$2; dur=$3; TOFF=$off DUR=$dur python3 tools/bateau_1012/film.py /root/three3 $C/$n > $C/$n.log 2>&1; }
export -f run; export C
printf "%s\n" "a 0 3.0" "b 2.95 3.0" "c 5.9 3.0" "d 8.85 3.0" "e 11.8 3.0" "f 14.75 3.2" | xargs -P2 -L1 bash -c 'run $0 $1 $2'
echo ALLDONE > $C/done
