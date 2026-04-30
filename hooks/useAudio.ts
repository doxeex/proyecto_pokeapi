'use client';
import { useState, useRef, useCallback } from 'react';

export function useAudio() {
  const [vol, setVol] = useState(0.7);
  const [soundOn, setSoundOn] = useState(true);
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const acRef  = useRef<AudioContext | null>(null);

  const getAC = useCallback((): AudioContext => {
    if (!acRef.current) {
      acRef.current = new (window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    if (acRef.current.state === 'suspended') acRef.current.resume();
    return acRef.current;
  }, []);

  const startBGM = useCallback(() => {
    if (!soundOn || !bgmRef.current) return;
    bgmRef.current.volume = vol;
    bgmRef.current.play().catch(() => {});
  }, [soundOn, vol]);

  const toggleMusic = useCallback(() => {
    setSoundOn(prev => {
      const next = !prev;
      if (bgmRef.current) {
        if (next) { bgmRef.current.volume = vol; bgmRef.current.play().catch(() => {}); }
        else bgmRef.current.pause();
      }
      return next;
    });
  }, [vol]);

  const updateVolume = useCallback((v: number) => {
    setVol(v / 100);
    if (bgmRef.current) bgmRef.current.volume = soundOn ? v / 100 : 0;
  }, [soundOn]);

  const sfx = useCallback((type: 'ok' | 'no') => {
    if (!soundOn) return;
    const ctx = getAC(), t = ctx.currentTime, sg = ctx.createGain();
    sg.gain.value = vol * 0.5;
    sg.connect(ctx.destination);
    const seq = type === 'ok'
      ? [[523, 0, .2, 'sine'], [659, .1, .2, 'sine'], [784, .2, .2, 'sine'], [1047, .32, .25, 'sine']] as const
      : [[392, 0, .4, 'square'], [330, .14, .4, 'square'], [262, .28, .5, 'square']] as const;
    seq.forEach(([f, dt, dur, tp]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = tp as OscillatorType; o.frequency.value = f as number;
      o.connect(g); g.connect(sg);
      g.gain.setValueAtTime(0, t + (dt as number));
      g.gain.linearRampToValueAtTime(.4, t + (dt as number) + .02);
      g.gain.exponentialRampToValueAtTime(.001, t + (dt as number) + (dur as number));
      o.start(t + (dt as number)); o.stop(t + (dt as number) + (dur as number) + .02);
    });
  }, [soundOn, vol, getAC]);

  return { vol, soundOn, bgmRef, startBGM, toggleMusic, updateVolume, sfx };
}
