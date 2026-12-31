#!/usr/bin/env python3
"""Original synthesized score v2: trio 3-note motif, selective foley, sparse whoosh.
120 BPM, 32 s. Duck before title, silence before rendang punchline."""
import math, wave, struct, random
SR=44100; DUR=32.0; N=int(SR*DUR); buf=[0.0]*N; random.seed(7)
def add(start,fn,dur,gain=1.0):
    s=int(start*SR)
    for i in range(int(dur*SR)):
        if 0<=s+i<N: buf[s+i]+=gain*fn(i/SR)
def pluck(f):
    return lambda t:(math.sin(2*math.pi*f*t)+.35*math.sin(4*math.pi*f*t))*math.exp(-t*7)
def kick(t): return math.sin(2*math.pi*(110-60*t)*t)*math.exp(-t*14)
def noise(t): return (random.random()*2-1)*math.exp(-t*22)
def paper(t): return (random.random()*2-1)*math.sin(math.pi*min(t/.3,1))*.35
def click(t): return (1 if t<.012 else -0.6)*math.exp(-t*180)
def pop_snd(t): return math.sin(2*math.pi*(500+900*t)*t)*math.exp(-t*26)
def drawer(t): return (random.random()*2-1)*math.sin(math.pi*min(t/.5,1))*.22*(1-t)
def sizzle(t): return (random.random()*2-1)*.16
def whoosh(t): return (random.random()*2-1)*math.sin(math.pi*min(t/.45,1))*.4
chords=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,294]]
for bar in range(16):
    ch=chords[bar%4]
    for beat in range(4):
        t=bar*2+beat*.5
        add(t,kick,.22,.42)
        if beat%2: add(t,noise,.12,.13)
        for s in range(2): add(t+s*.25,noise,.05,.04)
        add(t,pluck(ch[beat%3]*2),.5,.17)
        if beat==0: add(t,pluck(ch[0]/2),1.6,.26)
# trio motif: three notes (cat-fox-wolf), varied at polaroids / journey / title / markas
MOTIF=[523.3,659.3,784.0]
for base,gain,step in [(7.7,.22,.4),(19.2,.20,.45),(23.7,.26,.35),(29.6,.24,.5)]:
    for i,f in enumerate(MOTIF): add(base+i*step,pluck(f),.7,gain)
# foley on visual hits
add(0.4,paper,.3,.5)                       # notebook writing
for t in [4.1,4.75,5.4]: add(t,pop_snd,.18,.35)   # chat pops
add(6.0,pop_snd,.25,.6); add(6.05,click,.08,.4)   # IKUT button
for t in [7.7,8.5,9.3]: add(t,click,.08,.55); add(t+.09,click,.08,.4)  # polaroid shutter
add(13.0,pop_snd,.2,.5)                    # rendang bubble
add(14.25,click,.1,.5); add(14.35,pluck(1174.7),.4,.16)  # absurd hat boing-ish ding
add(15.5,drawer,.5,.7)                     # Ide Gila drawer slide
add(21.4,pluck(880),.4,.2)                 # map pin
add(23.7,paper,.35,.55); add(24.4,paper,.35,.55)  # collage letters
add(30.6,sizzle,1.2,.5)                    # rendang sizzle, quiet, at poster hold
for t in [3.1,12.0,22.9]: add(t,whoosh,.45,.16)   # only big camera moves
# music ducks just before title reveal; silence before punchline (kept from v1)
for i in range(int(23.0*SR),int(23.65*SR)): buf[i]*=0.35
for i in range(int(28.25*SR),int(28.85*SR)): buf[i]*=0.10
buf=[math.tanh(v*1.6)*.72 for v in buf]  # soft-clip peaks so loudnorm can reach -14 LUFS
peak=max(abs(v) for v in buf) or 1
with wave.open('out/mix.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v/peak*.89))*32767)) for v in buf))
print('audio out/mix.wav')
