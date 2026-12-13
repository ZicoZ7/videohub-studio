"""Level supplied narration and optionally mix in quiet, time-aligned Foley."""
import argparse
import json
from pathlib import Path
import re
import subprocess
import tempfile


def ffmpeg(*args):
    return subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostdin", "-y", *map(str, args)],
        capture_output=True, text=True, check=True,
    ).stderr


def measure(source):
    report = ffmpeg("-i", source, "-af", "loudnorm=I=-15:TP=-1.5:LRA=8:print_format=json",
                    "-f", "null", "-")
    return json.loads(re.search(r'\{\s*"input_i".*?\}', report, re.S).group())


def normalize(source, destination, duration):
    measured = measure(source)
    fields = ":".join(f"measured_{key}={measured['input_'+key]}" for key in ("i", "lra", "tp"))
    fields += f":measured_thresh={measured['input_thresh']}:offset={measured['target_offset']}"
    samples = round(duration * 48000)
    with tempfile.TemporaryDirectory() as directory:
        leveled = Path(directory) / "leveled.wav"
        ffmpeg("-i", source, "-af", f"loudnorm=I=-15:TP=-1.5:LRA=8:{fields}:linear=true",
               "-ar", 48000, "-ac", 2, "-c:a", "pcm_s24le", leveled)
        ffmpeg("-i", leveled, "-af", f"apad=whole_len={samples},atrim=end_sample={samples}",
               "-c:a", "pcm_s24le", destination)


def mix(voice, output, duration, foley=None, leveled_voice=None):
    output.parent.mkdir(parents=True, exist_ok=True)
    if leveled_voice:
        leveled_voice.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as temp:
        scratch = Path(temp)
        spoken = scratch / "prepared.wav"
        speech_filter = ("highpass=f=73,equalizer=f=235:t=q:w=1.1:g=-1.8,"
                         "equalizer=f=2700:t=q:w=.82:g=2.6,"
                         "acompressor=threshold=.074:ratio=3:attack=5:release=105:knee=3.5")
        ffmpeg("-i", voice, "-af", speech_filter, "-ar", 48000, "-ac", 2, "-c:a", "pcm_f32le", spoken)
        if leveled_voice:
            normalize(spoken, leveled_voice, duration)
        if foley:
            voice_bed = leveled_voice or scratch / "leveled.wav"
            if not leveled_voice:
                normalize(spoken, voice_bed, duration)
            combined = scratch / "combined.wav"
            ffmpeg("-i", voice_bed, "-i", foley, "-filter_complex",
                   "[1:a]volume=-7dB[fx];[0:a][fx]amix=inputs=2:duration=first:normalize=0",
                   "-c:a", "pcm_f32le", combined)
            normalize(combined, output, duration)
        else:
            normalize(spoken, output, duration)
    report = measure(output)
    print(f"{output}  {report['input_i']} LUFS integrated  {report['input_tp']} dBTP")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("voice", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--duration", required=True, type=float)
    parser.add_argument("--foley", type=Path)
    parser.add_argument("--leveled-voice", type=Path)
    options = parser.parse_args()
    mix(options.voice, options.output, options.duration, options.foley, options.leveled_voice)
