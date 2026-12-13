import math
import random
from array import array
from pathlib import Path
import wave

RATE = 48_000
TAU = math.tau


def sound(name):
    """Deterministic, original short effects for Foley cues."""
    lengths = {'door-knock': .21, 'brass-latch': .26, 'wood-slide': .49,
               'glass-tumble': .57, 'counter-pour': .72, 'soda-fizz': .61,
               'door-thump': .28, 'floor-step': .19, 'bottle-rattle': .56}
    rng = random.Random(name)
    out = array('f')
    previous = 0
    for i in range(round(lengths[name] * RATE)):
        t = i / RATE
        noise = rng.uniform(-1, 1)
        previous = .88 * previous + .12 * noise
        if name in {'door-knock', 'door-thump', 'floor-step'}:
            pitch, decay = {'door-knock': (128, 28), 'door-thump': (61, 19), 'floor-step': (89, 36)}[name]
            y = math.exp(-decay*t)*(.68*math.sin(TAU*pitch*t)+.23*math.sin(TAU*(pitch*1.86)*t)+.36*previous)
        elif name in {'brass-latch', 'glass-tumble', 'bottle-rattle'}:
            hits = {'brass-latch': (0,.095), 'glass-tumble': (0,.029,.074,.112,.216), 'bottle-rattle': (0,.081,.14,.26,.31)}[name]
            y = 0
            for j, impact in enumerate(hits):
                d = t-impact
                if d >= 0:
                    f = 960+277*j if name == 'brass-latch' else 1050+486*j
                    y += math.exp(-d*(24+j*4))*(math.sin(TAU*f*d)+.39*math.sin(TAU*f*2.36*d)+.16*noise)/3
        else:
            a = math.sin(math.pi*t/lengths[name])**.60
            if name == 'wood-slide':
                y = a*(previous*.89+math.sin(TAU*(92*t+11*t*t))*.20)
            elif name == 'soda-fizz':
                y = a*(.36*noise+.22*previous)*(0.75+.25*math.sin(TAU*28*t))
            else:
                y = a*(previous*.56+.21*noise+.16*math.sin(TAU*(139*t+71*t*t))*(.5+.5*math.sin(TAU*23*t)))
        out.append(y*min(1,t/.004,max(0,(lengths[name]-t)/.024)))
    return out


def write_wav(path, values):
    path = Path(path)
    path.parent.mkdir(parents=True,exist_ok=True)
    result = array('h', (round(max(-1,min(1,value))*32767) for value in values))
    with wave.open(str(path),'wb') as output:
        output.setparams((1,2,RATE,len(result),'NONE','not compressed'))
        output.writeframes(result.tobytes())
