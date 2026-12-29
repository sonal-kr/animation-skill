export const ss = (f: number, a: number, b: number) => { const x = Math.min(1, Math.max(0, (f - a) / (b - a))); return x * x * x * (x * (x * 6 - 15) + 10); };
