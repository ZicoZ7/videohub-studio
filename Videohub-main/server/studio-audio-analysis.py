import json
import subprocess
import sys

import librosa
import numpy as np


ffmpeg, source, mode, start, length = sys.argv[1:]
sample_rate = 22_050
data = subprocess.run(
    [ffmpeg, "-v", "error", "-nostdin", "-protocol_whitelist", "file,pipe", "-ss", start, "-i", source,
     "-vn", "-t", length, "-ac", "1", "-ar", str(sample_rate), "-f", "f32le", "pipe:1"],
    check=True, capture_output=True,
).stdout
audio = np.frombuffer(data, dtype="<f4")
result = {"engine": "librosa", "times": []}
if len(audio) > 2048 and np.max(np.abs(audio)) > 0.0001:
    hop = 128 if mode == "attack" else 512
    if mode == "attack":
        pad = 4096
        signal = np.pad(audio, (pad, 0))
        detected = librosa.onset.onset_detect(y=signal, sr=sample_rate, hop_length=hop, backtrack=True, units="time")
        result["times"] = [max(0.0, round(float(t) - pad / sample_rate, 4)) for t in detected]
    else:
        tempo, times = librosa.beat.beat_track(y=audio, sr=sample_rate, hop_length=hop, units="time")
        result.update(bpm=round(float(np.atleast_1d(tempo)[0]), 2),
                      times=[round(float(t) + float(start), 4) for t in times])
print(json.dumps(result))
