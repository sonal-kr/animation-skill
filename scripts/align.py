"""Word-level timestamps for a voiceover (runs in the cloud, see .github/workflows/align.yml).

    python scripts/align.py <audio> <out.json> [model] [initial prompt]

Writes {"words": [{"text", "start", "end", "p"}]}. Speaker labels and spelling are fixed later by
scripts/merge-alignment.py, which maps these timings onto the recorded script.
"""
import json
import sys

from faster_whisper import WhisperModel

audio, out = sys.argv[1], sys.argv[2]
model_name = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] else "small.en"
prompt = sys.argv[4] if len(sys.argv) > 4 and sys.argv[4] else None

model = WhisperModel(model_name, device="cpu", compute_type="int8")
if audio.lower().endswith(".wav"):
    # read a 16 kHz mono WAV directly (sidesteps PyAV version mismatches)
    import wave

    import numpy as np

    with wave.open(audio) as w:
        assert w.getframerate() == 16000 and w.getnchannels() == 1, "need 16 kHz mono"
        audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
segments, info = model.transcribe(
    audio,
    word_timestamps=True,
    initial_prompt=prompt,
    beam_size=5,
    # dropping a whole sentence is the failure we are fixing, so do not let earlier text steer later decoding
    condition_on_previous_text=False,
    vad_filter=False,
)
words = []
for seg in segments:
    for w in seg.words or []:
        words.append({"text": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3), "p": round(w.probability, 3)})
    print(f"{seg.start:7.2f}-{seg.end:7.2f} {seg.text.strip()}", flush=True)
with open(out, "w", encoding="utf-8") as f:
    json.dump({"duration": info.duration, "words": words}, f, indent=0)
print(f"{len(words)} words, {info.duration:.2f} s")
