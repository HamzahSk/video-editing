#!/usr/bin/env python3
"""Original synthesized score: marimba-ish plucks, kick/clap/shaker, pops/whooshes. 120 BPM, 32 s."""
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
def whoosh(t): return (random.random()*2-1)*math.sin(math.pi*min(t/.45,1))*.5
chords=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,294]]
for bar in range(16):
    ch=chords[bar%4]
    for beat in range(4):
        t=bar*2+beat*.5
        add(t,kick,.22,.5)
        if beat%2: add(t,noise,.12,.16)          # clap-ish
        for s in range(2): add(t+s*.25,noise,.05,.05)  # shaker 8ths
        add(t,pluck(ch[beat%3]*2),.5,.20)        # marimba melody
        if beat==0: add(t,pluck(ch[0]/2),1.6,.30)  # bass root
for t in [0.4,4.8,5.5,6.2,7.2,9.6,10.4,11.2,15,15.8,16.6,22,24.6,25.3,28.7]:
    add(t,pluck(880),.3,.18)                     # pop/ding on visual hits
for t in [4.0,9.0,14.0,19.0,24.0,28.0]:
    add(t,whoosh,.45,.20)                        # camera whips
for i in range(int(28.1*SR),int(28.65*SR)): buf[i]*=0.12  # silence before punchline
peak=max(abs(v) for v in buf) or 1
with wave.open('out/mix.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v/peak*.89))*32767)) for v in buf))
print('audio out/mix.wav')
