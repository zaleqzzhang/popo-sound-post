#!/usr/bin/env python3
"""Build the complete American-English voice set and scene ambience.

Requirements:
  - Node.js (to read the JavaScript data files)
  - edge-tts CLI (Microsoft Edge neural voices)
  - ffmpeg / ffprobe
  - Python 3.8+, numpy
"""

import argparse
import concurrent.futures
import hashlib
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import wave
from pathlib import Path

import numpy as np


ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "assets" / "audio"
MAP_PATH = ROOT / "js" / "audio-map.js"
COLLECT_SCRIPT = ROOT / "scripts" / "collect_audio.js"
DEFAULT_EDGE = Path("/Users/zhangqingzheng/.local/bin/edge-tts")

SR = 44100
DURATION = 24
CROSSFADE = 2.0
SAMPLES = int(SR * DURATION)
TOTAL_SAMPLES = int(SR * (DURATION + CROSSFADE))
TIME = np.arange(TOTAL_SAMPLES, dtype=np.float64) / SR


def run(command, timeout=120, check=True):
    return subprocess.run(
        command,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        timeout=timeout,
        check=check,
    )


def sha1(value):
    return hashlib.sha1(value.encode("utf-8")).hexdigest()


def edge_binary():
    if DEFAULT_EDGE.exists():
        return str(DEFAULT_EDGE)
    found = shutil.which("edge-tts")
    if not found:
        raise RuntimeError("edge-tts CLI not found")
    return found


def ffmpeg_binary():
    found = shutil.which("ffmpeg")
    if not found:
        raise RuntimeError("ffmpeg not found")
    return found


def load_queue():
    with tempfile.NamedTemporaryFile(suffix=".json", delete=False) as handle:
        queue_path = handle.name
    try:
        result = run(["node", str(COLLECT_SCRIPT), queue_path], timeout=60)
        if result.stderr.strip():
            print(result.stderr.strip())
        with open(queue_path, "r", encoding="utf-8") as handle:
            return json.load(handle)
    finally:
        try:
            os.unlink(queue_path)
        except OSError:
            pass


PERFORMANCE_KINDS = {
    "line",
    "branch-prompt",
    "branch-option",
    "branch-reaction",
    "final",
}

SCENE_ROOM_CHAINS = {
    "u1": ",aecho=0.86:0.78:20|38:0.036|0.02",     # velvet theater
    "u2": ",aecho=0.9:0.86:8|16:0.018|0.009",       # open lakeside
    "u3": ",aecho=0.9:0.84:10|19:0.02|0.01",        # broadcast studio
    "u4": ",aecho=0.9:0.86:8|16:0.016|0.008",       # windy hill
    "u5": ",aecho=0.88:0.82:14|26:0.026|0.013",     # cozy closet
    "u6": ",aecho=0.88:0.82:12|22:0.022|0.011",     # festive street room
    "u7": ",aecho=0.86:0.8:18|32:0.03|0.015",       # station hall
    "u8": ",aecho=0.9:0.84:10|20:0.02|0.01",        # town street
    "u9": ",aecho=0.9:0.86:8|16:0.016|0.008",       # open farm
    "u10": ",aecho=0.88:0.82:15|28:0.028|0.014",    # classroom
    "u11": ",aecho=0.87:0.8:16|30:0.03|0.015",      # playground stage
    "u12": ",aecho=0.88:0.82:14|26:0.026|0.013",    # planning room
}


def parse_delta(value):
    match = re.match(r"\s*([+-]?\d+(?:\.\d+)?)", str(value or "0"))
    return float(match.group(1)) if match else 0.0


def format_rate(value):
    rounded = int(round(float(value)))
    return ("%+d" % rounded) + "%"


def format_pitch(value):
    rounded = int(round(float(value)))
    return ("%+d" % rounded) + "Hz"


def prosody_for(entry, config):
    """Add subtle, repeatable acting beats on top of the role baseline."""
    rate = parse_delta(config.get("rate", "+0%"))
    pitch = parse_delta(config.get("pitch", "+0Hz"))
    kind = entry.get("kind", "")
    text = entry.get("text", "")
    if kind in PERFORMANCE_KINDS:
        scale = 0.45 if entry.get("voice") == "narrator" else 1.0
        if "..." in text or "…" in text:
            rate -= 2.6 * scale
            pitch -= 0.6 * scale
        if "!" in text:
            rate += 1.4 * scale
            pitch += 0.9 * scale
        if "?" in text:
            rate += 0.5 * scale
            pitch += 1.0 * scale
        lower = text.lower()
        if any(phrase in lower for phrase in ("oh no", "oops", "ouch", "wait!", "stop!", "brrr")):
            rate += 1.8 * scale
            pitch += 1.6 * scale
        elif any(
            phrase in lower
            for phrase in ("yum", "wow", "hooray", "goal!", "great!", "yes!", "perfect!", "wonderful!")
        ):
            rate += 1.4 * scale
            pitch += 1.5 * scale
        if any(phrase in lower for phrase in ("don't worry", "take a deep breath", "that's okay", "it's okay")):
            rate -= 2.0 * scale
            pitch -= 0.8 * scale
        if lower.startswith("hmm") or "oh..." in lower or "oh…" in lower or "slowly" in lower or "maybe" in lower:
            rate -= 2.0 * scale
            pitch -= 0.6 * scale
        rate = max(-12.0, min(4.0, rate))
        pitch = max(-8.0, min(16.0, pitch))
    return format_rate(rate), format_pitch(pitch)


def synthesize_one(entry, voice_cast, cache_dir, edge, retries=4):
    config = voice_cast[entry["voice"]]
    rate, pitch = prosody_for(entry, config)
    cache_key = sha1(
        "|".join(
            [
                config["voice"],
                rate,
                pitch,
                entry["text"],
            ]
        )
    )
    cached = cache_dir / (cache_key + ".mp3")
    if cached.exists() and cached.stat().st_size > 1200:
        return cached, False

    temp_path = cache_dir / (cache_key + ".part.mp3")
    last_error = ""
    for attempt in range(retries):
        try:
            if temp_path.exists():
                temp_path.unlink()
            command = [
                edge,
                "--voice",
                config["voice"],
                "--rate",
                rate,
                "--pitch",
                pitch,
                "--text",
                entry["text"],
                "--write-media",
                str(temp_path),
                "--no-progress",
            ]
            result = run(command, timeout=75, check=False)
            if result.returncode == 0 and temp_path.exists() and temp_path.stat().st_size > 1200:
                os.replace(str(temp_path), str(cached))
                return cached, True
            last_error = (result.stderr or result.stdout or "empty audio").strip()
        except Exception as exc:  # noqa: BLE001
            last_error = str(exc)
        if temp_path.exists():
            try:
                temp_path.unlink()
            except OSError:
                pass
        time.sleep(1.2 * (attempt + 1))
    raise RuntimeError("TTS failed for %s: %s" % (entry["text"][:80], last_error))


def master_one(entry, raw_path, out_dir, ffmpeg, retries=2):
    filename = "v-" + sha1(entry["key"])[:14] + ".mp3"
    target = out_dir / filename
    common_chain = (
        "highpass=f=68,lowpass=f=12000,"
        "equalizer=f=190:t=q:w=1.1:g=1.1,"
        "equalizer=f=3200:t=q:w=1.2:g=0.45,"
        "equalizer=f=6500:t=q:w=1.4:g=-0.6,"
        "acompressor=threshold=0.14:ratio=1.9:attack=14:release=160:makeup=1.1"
    )
    room_chain = (
        SCENE_ROOM_CHAINS.get(entry.get("unit"), ",aecho=0.88:0.82:14|27:0.028|0.014")
        if entry.get("kind") in PERFORMANCE_KINDS
        else ""
    )
    pre_filter = common_chain + room_chain
    loudnorm_base = "loudnorm=I=-17:TP=-1.5:LRA=7"
    last_error = ""
    for attempt in range(retries):
        audio_filter = pre_filter + "," + loudnorm_base
        measure_command = [
            ffmpeg,
            "-hide_banner",
            "-nostats",
            "-i",
            str(raw_path),
            "-af",
            pre_filter + "," + loudnorm_base + ":print_format=json",
            "-f",
            "null",
            "-",
        ]
        measured = run(measure_command, timeout=75, check=False)
        match = re.search(r'\{\s*"input_i".*?\}', measured.stderr or "", re.S)
        if match:
            try:
                data = json.loads(match.group(0))
                audio_filter = (
                    pre_filter
                    + ","
                    + loudnorm_base
                    + ":measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true"
                    % (
                        data["input_i"],
                        data["input_tp"],
                        data["input_lra"],
                        data["input_thresh"],
                        data["target_offset"],
                    )
                )
            except (KeyError, ValueError, json.JSONDecodeError):
                pass
        command = [
            ffmpeg,
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-i",
            str(raw_path),
            "-af",
            audio_filter,
            "-ar",
            "44100",
            "-ac",
            "1",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "96k",
            str(target),
        ]
        result = run(command, timeout=75, check=False)
        if result.returncode == 0 and target.exists() and target.stat().st_size > 1000:
            return entry["key"], filename
        last_error = result.stderr.strip()
        time.sleep(0.4 * (attempt + 1))
    raise RuntimeError("Mastering failed for %s: %s" % (entry["key"][:80], last_error))


# ---------------------------------------------------------------------------
# Seamless procedural scene ambience
# ---------------------------------------------------------------------------


def shaped_noise(low, high, slope=0.8, seed=1):
    rng = np.random.default_rng(seed)
    white = rng.normal(0.0, 1.0, TOTAL_SAMPLES)
    spectrum = np.fft.rfft(white)
    freqs = np.fft.rfftfreq(TOTAL_SAMPLES, 1.0 / SR)
    mask = (freqs >= low) & (freqs <= high)
    spectrum[~mask] = 0.0
    spectrum[mask] *= 1.0 / np.maximum(freqs[mask], 30.0) ** slope
    spectrum[0] = 0.0
    signal = np.fft.irfft(spectrum, n=TOTAL_SAMPLES)
    std = np.std(signal)
    return signal / std if std > 1e-9 else signal


def lfo(cycles, phase=0.0, base=0.5, depth=0.5):
    return np.clip(base + depth * np.sin(2 * np.pi * cycles * TIME / DURATION + phase), 0.02, 1.4)


def stereo_buffer():
    return np.zeros((TOTAL_SAMPLES, 2), dtype=np.float64)


def add_signal(buffer, signal, gain=1.0, pan=0.0):
    pan = max(-1.0, min(1.0, pan))
    angle = (pan + 1.0) * math.pi / 4.0
    buffer[:, 0] += signal * gain * math.cos(angle)
    buffer[:, 1] += signal * gain * math.sin(angle)


def add_noise_layer(buffer, low, high, gain, slope=0.8, seed=1, cycles=2, phase=0.0, pan=0.0):
    layer = shaped_noise(low, high, slope, seed) * lfo(cycles, phase)
    add_signal(buffer, layer, gain, pan)


def place(buffer, signal, start, gain=1.0, pan=0.0):
    index = (np.arange(len(signal)) + int(start * SR)) % TOTAL_SAMPLES
    pan = max(-1.0, min(1.0, pan))
    angle = (pan + 1.0) * math.pi / 4.0
    buffer[index, 0] += signal * gain * math.cos(angle)
    buffer[index, 1] += signal * gain * math.sin(angle)


def bell(frequency, duration=2.4, brightness=0.25):
    count = int(duration * SR)
    t = np.arange(count) / SR
    attack = np.minimum(t / 0.008, 1.0)
    decay = np.exp(-t * (4.2 / max(duration, 0.1)))
    signal = (
        np.sin(2 * np.pi * frequency * t)
        + brightness * np.sin(2 * np.pi * frequency * 2.01 * t) * np.exp(-t * 2.4)
        + brightness * 0.45 * np.sin(2 * np.pi * frequency * 3.98 * t) * np.exp(-t * 4.0)
    )
    return signal * attack * decay


def chirp(f0, f1, duration=0.16, wobble=0.0):
    count = int(duration * SR)
    t = np.arange(count) / SR
    phase = np.linspace(0, 1, count)
    freq = f0 + (f1 - f0) * phase
    if wobble:
        freq = freq + wobble * np.sin(2 * np.pi * 28 * t)
    radians = 2 * np.pi * np.cumsum(freq) / SR
    envelope = np.sin(np.pi * phase) ** 1.3
    return (np.sin(radians) + 0.26 * np.sin(2 * radians)) * envelope


def tick(high=True):
    count = int(0.055 * SR)
    t = np.arange(count) / SR
    frequency = 1750.0 if high else 1350.0
    body = np.sin(2 * np.pi * frequency * t) * np.exp(-t * 85)
    rng = np.random.default_rng(91 if high else 92)
    click = rng.normal(0, 1, count) * np.exp(-t * 130) * 0.35
    return body + click


def soft_thump(frequency=72.0, duration=0.22):
    count = int(duration * SR)
    t = np.arange(count) / SR
    envelope = np.minimum(t / 0.012, 1.0) * np.exp(-t * 17)
    return np.sin(2 * np.pi * frequency * t) * envelope


def rustle(duration=0.7, seed=3):
    count = int(duration * SR)
    rng = np.random.default_rng(seed)
    noise = rng.normal(0, 1, count)
    spectrum = np.fft.rfft(noise)
    freqs = np.fft.rfftfreq(count, 1.0 / SR)
    spectrum[(freqs < 350) | (freqs > 4200)] = 0.0
    shaped = np.fft.irfft(spectrum, n=count)
    shaped /= np.std(shaped) + 1e-9
    t = np.arange(count) / SR
    envelope = np.sin(np.pi * np.minimum(t / duration, 1.0)) ** 1.6
    envelope *= 0.55 + 0.45 * np.sin(2 * np.pi * 5.0 * t) ** 2
    return shaped * envelope


def animal_bleat():
    duration = 0.85
    count = int(duration * SR)
    t = np.arange(count) / SR
    vibrato = 1.0 + 0.055 * np.sin(2 * np.pi * 7.0 * t)
    freq = 355.0 * vibrato * (1.0 - 0.08 * t / duration)
    radians = 2 * np.pi * np.cumsum(freq) / SR
    envelope = np.sin(np.pi * t / duration) ** 0.8
    return (np.sin(radians) + 0.38 * np.sin(2 * radians) + 0.16 * np.sin(3 * radians)) * envelope


def animal_moo():
    duration = 1.15
    count = int(duration * SR)
    t = np.arange(count) / SR
    freq = 118.0 * (1.0 + 0.04 * np.sin(2 * np.pi * 2.1 * t))
    radians = 2 * np.pi * np.cumsum(freq) / SR
    envelope = np.minimum(t / 0.18, 1.0) * np.minimum((duration - t) / 0.32, 1.0)
    return (
        np.sin(radians)
        + 0.42 * np.sin(2 * radians)
        + 0.2 * np.sin(3 * radians)
        + 0.08 * np.sin(5 * radians)
    ) * envelope


def add_birds(buffer, seed=10, count=7, gain=0.016):
    rng = np.random.default_rng(seed)
    for index in range(count):
        start = 1.0 + index * (DURATION - 2.0) / count + rng.uniform(-0.4, 0.4)
        base = rng.uniform(2300, 3600)
        pan = rng.uniform(-0.75, 0.75)
        for note in range(int(rng.integers(2, 5))):
            signal = chirp(base, base + rng.uniform(300, 900), rng.uniform(0.07, 0.14))
            place(buffer, signal, start + note * 0.12, gain * rng.uniform(0.7, 1.0), pan)


def add_bells(buffer, frequencies, gain=0.024, step=4.0, offset=0.8, pan_cycle=True):
    for index, frequency in enumerate(frequencies):
        start = (offset + index * step) % DURATION
        pan = math.sin(index * 1.7) * 0.55 if pan_cycle else 0.0
        place(buffer, bell(frequency, 2.8, 0.28), start, gain, pan)


def add_rain(buffer, seed=23, gain=0.017):
    rain = shaped_noise(700, 6500, 0.12, seed)
    rain *= 0.72 + 0.18 * np.sin(2 * np.pi * 2 * TIME / DURATION) + 0.1 * np.sin(2 * np.pi * 7 * TIME / DURATION)
    add_signal(buffer, rain, gain, 0.0)
    rng = np.random.default_rng(seed + 1)
    for index in range(34):
        start = rng.uniform(0, DURATION)
        count = int(rng.uniform(0.018, 0.045) * SR)
        drop = rng.normal(0, 1, count) * np.exp(-np.arange(count) / SR * 85)
        place(buffer, drop, start, gain * rng.uniform(0.25, 0.55), rng.uniform(-0.8, 0.8))


def add_pad(buffer, frequencies, gain=0.012, cycles=1):
    for index, frequency in enumerate(frequencies):
        envelope = lfo(cycles + index, phase=index * 0.8, base=0.42, depth=0.3)
        signal = np.sin(2 * np.pi * frequency * TIME) * envelope
        signal += 0.18 * np.sin(2 * np.pi * frequency * 2.0 * TIME) * envelope
        add_signal(buffer, signal, gain, (-0.55 + index * 1.1 / max(1, len(frequencies) - 1)))


def add_clock(buffer, gain=0.012, step=1.0):
    count = int(DURATION / step)
    for index in range(count):
        place(buffer, tick(index % 2 == 0), index * step, gain, -0.18 if index % 2 == 0 else 0.18)


def add_crowd(buffer, seed=51, gain=0.018):
    murmur = shaped_noise(150, 880, 0.75, seed)
    envelope = 0.65 + 0.15 * np.sin(2 * np.pi * 2 * TIME / DURATION) + 0.1 * np.sin(2 * np.pi * 5 * TIME / DURATION + 1.1)
    envelope += 0.08 * np.sin(2 * np.pi * 11 * TIME / DURATION + 0.3)
    add_signal(buffer, murmur * envelope, gain, 0.0)
    add_signal(buffer, shaped_noise(180, 820, 0.75, seed + 7) * envelope, gain * 0.75, 0.45)


def amb_theater():
    buffer = stereo_buffer()
    add_noise_layer(buffer, 60, 900, 0.022, 0.85, 101, cycles=2, pan=-0.25)
    add_noise_layer(buffer, 80, 1100, 0.018, 0.85, 102, cycles=3, phase=1.2, pan=0.3)
    add_pad(buffer, [130.81, 164.81, 196.0, 261.63], gain=0.011)
    notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63]
    for index, frequency in enumerate(notes):
        place(buffer, bell(frequency, 3.0, 0.22), 0.6 + index * 4.0, 0.03, math.sin(index * 1.4) * 0.55)
    curtain = shaped_noise(250, 2200, 0.55, 109)
    curtain *= 0.35 + 0.25 * np.sin(2 * np.pi * 3 * TIME / DURATION) + 0.15 * np.sin(2 * np.pi * 7 * TIME / DURATION + 0.9)
    add_signal(buffer, curtain, 0.009, 0.0)
    return buffer


def amb_lake():
    buffer = stereo_buffer()
    water = shaped_noise(180, 2900, 0.32, 201)
    wave = 0.45 + 0.32 * np.sin(2 * np.pi * 1 * TIME / DURATION) + 0.18 * np.sin(2 * np.pi * 4 * TIME / DURATION + 1.2)
    add_signal(buffer, water * wave, 0.038, -0.12)
    add_signal(buffer, shaped_noise(220, 2600, 0.3, 202) * wave, 0.028, 0.35)
    add_noise_layer(buffer, 90, 700, 0.012, 0.8, 203, cycles=3, phase=0.4)
    add_birds(buffer, seed=210, count=8, gain=0.017)
    for index in range(10):
        start = 1.4 + index * 2.35
        signal = chirp(520 + (index % 3) * 90, 840 + (index % 4) * 70, 0.09, wobble=22)
        place(buffer, signal, start, 0.012, math.sin(index * 1.8) * 0.7)
    return buffer


def amb_weather():
    buffer = stereo_buffer()
    add_noise_layer(buffer, 55, 300, 0.012, 0.8, 301, cycles=1, pan=-0.2)
    add_noise_layer(buffer, 90, 650, 0.022, 0.65, 302, cycles=3, phase=0.6, pan=0.25)
    add_rain(buffer, seed=310, gain=0.021)
    for index, frequency in enumerate([659.25, 523.25, 659.25, 523.25]):
        place(buffer, bell(frequency, 1.1, 0.2), index * 6.0, 0.022, 0.1 if index % 2 == 0 else -0.1)
    return buffer


def amb_windmill():
    buffer = stereo_buffer()
    add_noise_layer(buffer, 90, 820, 0.038, 0.68, 401, cycles=3, phase=0.0, pan=-0.3)
    add_noise_layer(buffer, 120, 960, 0.028, 0.68, 402, cycles=4, phase=1.5, pan=0.3)
    add_bells(buffer, [523.25, 659.25, 783.99, 659.25, 587.33, 783.99], gain=0.027, step=4.0, offset=0.5)
    add_birds(buffer, seed=410, count=6, gain=0.014)
    return buffer


def amb_clothesline():
    buffer = stereo_buffer()
    add_noise_layer(buffer, 110, 950, 0.032, 0.66, 501, cycles=3, phase=0.3, pan=-0.25)
    add_noise_layer(buffer, 180, 1400, 0.016, 0.58, 502, cycles=5, phase=1.0, pan=0.3)
    for index in range(8):
        start = 0.9 + index * 3.0 + (0.25 if index % 2 else 0.0)
        place(buffer, rustle(0.62, seed=520 + index), start, 0.022, (-1) ** index * 0.48)
    add_birds(buffer, seed=510, count=7, gain=0.016)
    place(buffer, bell(659.25, 2.2, 0.2), 14.0, 0.018, 0.2)
    return buffer


def amb_festival():
    buffer = stereo_buffer()
    add_crowd(buffer, seed=601, gain=0.016)
    add_pad(buffer, [130.81, 196.0, 261.63, 329.63], gain=0.012, cycles=2)
    for index in range(16):
        start = index * 1.5
        frequency = 560.0 if index % 2 == 0 else 690.0
        count = int(0.13 * SR)
        t = np.arange(count) / SR
        wood = (np.sin(2 * np.pi * frequency * t) + 0.3 * np.sin(2 * np.pi * frequency * 2.1 * t)) * np.exp(-t * 38)
        place(buffer, wood, start, 0.017 if index % 4 else 0.021, (-1) ** index * 0.25)
    add_bells(buffer, [523.25, 659.25, 783.99, 659.25, 880.0], gain=0.022, step=4.8, offset=0.6)
    return buffer


def amb_station():
    buffer = stereo_buffer()
    add_noise_layer(buffer, 70, 900, 0.02, 0.8, 701, cycles=1, pan=-0.2)
    add_noise_layer(buffer, 110, 1500, 0.012, 0.7, 702, cycles=2, phase=0.8, pan=0.3)
    for index in range(16):
        start = index * 1.5
        place(buffer, soft_thump(68 + (index % 2) * 6, 0.2), start, 0.022, -0.08)
        place(buffer, soft_thump(74, 0.16), start + 0.34, 0.015, 0.08)
    whoosh = shaped_noise(160, 1700, 0.48, 710)
    whoosh *= 0.25 + 0.25 * (0.5 + 0.5 * np.sin(2 * np.pi * 2 * TIME / DURATION - 0.8)) ** 2
    add_signal(buffer, whoosh, 0.016, 0.0)
    for index, frequency in enumerate([783.99, 659.25, 783.99, 659.25]):
        place(buffer, bell(frequency, 1.4, 0.18), index * 6.0, 0.022, 0.0)
    return buffer


def amb_town():
    buffer = stereo_buffer()
    add_noise_layer(buffer, 80, 1100, 0.022, 0.75, 801, cycles=2, pan=-0.25)
    add_noise_layer(buffer, 180, 1600, 0.012, 0.65, 802, cycles=3, phase=1.0, pan=0.3)
    add_birds(buffer, seed=810, count=5, gain=0.013)
    for index, start in enumerate([2.6, 10.4, 18.3]):
        place(buffer, bell(1318.5, 1.0, 0.35), start, 0.022, (-1) ** index * 0.55)
        place(buffer, bell(1318.5, 0.8, 0.35), start + 0.18, 0.017, (-1) ** index * 0.55)
    for index in range(12):
        place(buffer, soft_thump(95, 0.09), index * 2.0, 0.009, -0.15)
        place(buffer, soft_thump(105, 0.08), index * 2.0 + 0.34, 0.007, 0.15)
    return buffer


def amb_farm():
    buffer = stereo_buffer()
    grass = shaped_noise(180, 2600, 0.5, 901)
    grass *= 0.6 + 0.2 * np.sin(2 * np.pi * 2 * TIME / DURATION) + 0.12 * np.sin(2 * np.pi * 5 * TIME / DURATION + 0.7)
    add_signal(buffer, grass, 0.02, -0.1)
    add_noise_layer(buffer, 80, 650, 0.015, 0.72, 902, cycles=2, phase=0.4, pan=0.25)
    add_birds(buffer, seed=910, count=8, gain=0.015)
    for start in [4.4, 16.6]:
        place(buffer, animal_bleat(), start, 0.019, -0.38)
    place(buffer, animal_moo(), 10.4, 0.014, 0.46)
    place(buffer, bell(659.25, 2.2, 0.18), 20.8, 0.015, 0.2)
    return buffer


def amb_classroom():
    buffer = stereo_buffer()
    add_noise_layer(buffer, 65, 700, 0.019, 0.85, 1001, cycles=1, pan=-0.15)
    add_noise_layer(buffer, 110, 1200, 0.01, 0.78, 1002, cycles=2, phase=1.0, pan=0.25)
    add_clock(buffer, gain=0.015, step=1.0)
    add_birds(buffer, seed=1010, count=4, gain=0.009)
    for index, start in enumerate([5.2, 6.0, 14.3, 15.1]):
        place(buffer, rustle(0.52, seed=1020 + index), start, 0.012, (-1) ** index * 0.36)
    for index, frequency in enumerate([659.25, 523.25, 659.25, 523.25]):
        place(buffer, bell(frequency, 1.5, 0.16), index * 6.0, 0.017, 0.0)
    return buffer


def amb_stage():
    buffer = stereo_buffer()
    add_crowd(buffer, seed=1101, gain=0.018)
    add_pad(buffer, [146.83, 220.0, 293.66, 369.99], gain=0.012, cycles=2)
    for index in range(32):
        start = index * 0.75
        signal = rustle(0.11, seed=1120 + index) * np.sin(np.linspace(0, np.pi, int(0.11 * SR)))
        place(buffer, signal, start, 0.008 if index % 4 else 0.011, math.sin(index * 0.9) * 0.5)
    add_bells(buffer, [440.0, 554.37, 659.25, 880.0, 659.25], gain=0.018, step=4.8, offset=0.9)
    return buffer


def amb_planning():
    buffer = stereo_buffer()
    add_noise_layer(buffer, 65, 700, 0.019, 0.85, 1201, cycles=1, pan=-0.2)
    add_noise_layer(buffer, 110, 1300, 0.009, 0.78, 1202, cycles=2, phase=0.9, pan=0.25)
    add_clock(buffer, gain=0.013, step=1.0)
    add_pad(buffer, [196.0, 261.63, 329.63], gain=0.009, cycles=1)
    notes = [523.25, 659.25, 587.33, 783.99, 659.25, 587.33]
    for index, frequency in enumerate(notes):
        place(buffer, bell(frequency, 1.7, 0.2), 0.8 + index * 4.0, 0.021, math.sin(index * 1.4) * 0.5)
    for index, start in enumerate([7.4, 19.4]):
        place(buffer, rustle(0.62, seed=1220 + index), start, 0.013, (-1) ** index * 0.4)
    return buffer


AMBIENCE_BUILDERS = {
    "theater": amb_theater,
    "lake": amb_lake,
    "weather": amb_weather,
    "windmill": amb_windmill,
    "clothesline": amb_clothesline,
    "festival": amb_festival,
    "station": amb_station,
    "town": amb_town,
    "farm": amb_farm,
    "classroom": amb_classroom,
    "stage": amb_stage,
    "planning": amb_planning,
}


def finalize_loop(buffer):
    cross = int(CROSSFADE * SR)
    fade = np.linspace(0.0, 1.0, cross, dtype=np.float64)
    output = buffer[:SAMPLES].copy()
    output[:cross] = buffer[:cross] * (fade ** 0.5)[:, None] + buffer[SAMPLES:SAMPLES + cross] * (
        (1.0 - fade) ** 0.5
    )[:, None]
    output -= np.mean(output, axis=0, keepdims=True)
    peak = float(np.max(np.abs(output)))
    rms = float(np.sqrt(np.mean(output ** 2)))
    scale = 0.058 / (rms + 1e-9)
    if peak * scale > 0.72:
        scale = 0.72 / (peak + 1e-9)
    output *= scale
    return output


def write_wav(path, stereo):
    pcm = np.clip(stereo, -1.0, 1.0)
    pcm = (pcm * 32767.0).astype("<i2")
    with wave.open(str(path), "wb") as handle:
        handle.setnchannels(2)
        handle.setsampwidth(2)
        handle.setframerate(SR)
        handle.writeframes(pcm.tobytes())


def build_ambience(out_dir, ffmpeg):
    mapping = {}
    with tempfile.TemporaryDirectory(prefix="popo-ambience-") as temp_dir:
        for name, builder in AMBIENCE_BUILDERS.items():
            wav_path = Path(temp_dir) / (name + ".wav")
            wav_path.write_bytes(b"")
            stereo = finalize_loop(builder())
            write_wav(wav_path, stereo)
            filename = "ambience-" + name + ".mp3"
            target = out_dir / filename
            command = [
                ffmpeg,
                "-y",
                "-hide_banner",
                "-loglevel",
                "error",
                "-i",
                str(wav_path),
                "-af",
                "loudnorm=I=-27:TP=-4:LRA=6",
                "-ar",
                "44100",
                "-ac",
                "2",
                "-c:a",
                "libmp3lame",
                "-b:a",
                "128k",
                str(target),
            ]
            run(command, timeout=120)
            mapping[name] = filename
            print("  ambience: %-11s %5.1f KB" % (name, target.stat().st_size / 1024))
    return mapping


def write_map(voice_cast, line_map, ambience_map, stats):
    payload = {
        "version": 2,
        "generatedBy": "Microsoft Edge neural TTS (en-US + multilingual neural voices), performance prosody, studio room mastering and procedural scene ambience",
        "voiceCast": voice_cast,
        "lines": dict(sorted(line_map.items())),
        "ambience": ambience_map,
        "stats": stats,
    }
    serialized = json.dumps(payload, ensure_ascii=False, indent=2)
    MAP_PATH.write_text(
        "// Generated by scripts/build_audio.py. Do not edit by hand.\n"
        "window.SoundPostAudioMap = "
        + serialized
        + ";\n",
        encoding="utf-8",
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--workers", type=int, default=8)
    parser.add_argument("--cache-dir", default="/tmp/popo-edge-cache-v2")
    parser.add_argument("--skip-ambience", action="store_true")
    args = parser.parse_args()

    edge = edge_binary()
    ffmpeg = ffmpeg_binary()
    queue = load_queue()
    entries = queue["entries"]
    voice_cast = queue["voiceCast"]
    print("Audio queue: %d lines, %d characters" % (len(entries), sum(len(e["text"]) for e in entries)))

    cache_dir = Path(args.cache_dir)
    cache_dir.mkdir(parents=True, exist_ok=True)
    next_dir = ROOT / "assets" / "audio.next"
    if next_dir.exists():
        shutil.rmtree(next_dir)
    next_dir.mkdir(parents=True)

    started = time.time()
    raw_paths = {}
    failures = []
    generated = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as executor:
        future_map = {
            executor.submit(synthesize_one, entry, voice_cast, cache_dir, edge): entry for entry in entries
        }
        completed = 0
        for future in concurrent.futures.as_completed(future_map):
            entry = future_map[future]
            completed += 1
            try:
                raw_path, fresh = future.result()
                raw_paths[entry["key"]] = raw_path
                if fresh:
                    generated += 1
            except Exception as exc:  # noqa: BLE001
                failures.append((entry["key"], str(exc)))
                print("  FAILED: %s" % exc)
            if completed % 25 == 0 or completed == len(entries):
                print(
                    "  synthesized %d/%d (fresh %d, cached %d, failed %d)"
                    % (completed, len(entries), generated, completed - generated - len(failures), len(failures))
                )
    if failures:
        print("Synthesis failed for %d lines. Retrying failed lines once..." % len(failures))
        for key, _ in list(failures):
            entry = next(item for item in entries if item["key"] == key)
            raw_path, fresh = synthesize_one(entry, voice_cast, cache_dir, edge, retries=5)
            raw_paths[key] = raw_path
        failures = []

    print("Mastering %d dialogue lines..." % len(entries))
    line_map = {}
    master_failures = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=min(args.workers, 6)) as executor:
        future_map = {
            executor.submit(master_one, entry, raw_paths[entry["key"]], next_dir, ffmpeg): entry
            for entry in entries
        }
        completed = 0
        for future in concurrent.futures.as_completed(future_map):
            completed += 1
            try:
                key, filename = future.result()
                line_map[key] = filename
            except Exception as exc:  # noqa: BLE001
                master_failures.append(str(exc))
                print("  FAILED: %s" % exc)
            if completed % 75 == 0 or completed == len(entries):
                print("  mastered %d/%d" % (completed, len(entries)))
    if master_failures:
        raise RuntimeError("Mastering failures: %s" % "; ".join(master_failures[:3]))

    if args.skip_ambience:
        old_map_path = MAP_PATH
        ambience_map = {}
        if old_map_path.exists():
            old_text = old_map_path.read_text(encoding="utf-8")
            marker = '"ambience":'
            if marker in old_text:
                try:
                    old_json = json.loads(old_text.split("window.SoundPostAudioMap = ", 1)[1].rsplit(";", 1)[0])
                    ambience_map = old_json.get("ambience", {})
                except Exception:  # noqa: BLE001
                    ambience_map = {}
    else:
        print("Rendering 12 seamless scene ambience loops...")
        ambience_map = build_ambience(next_dir, ffmpeg)

    stats = queue["stats"]
    stats["ambience"] = len(ambience_map)
    stats["totalFiles"] = len(line_map) + len(ambience_map)
    write_map(voice_cast, line_map, ambience_map, stats)

    if AUDIO_DIR.exists():
        backup_dir = ROOT / "assets" / "audio.previous"
        if backup_dir.exists():
            shutil.rmtree(backup_dir)
        os.replace(str(AUDIO_DIR), str(backup_dir))
        os.replace(str(next_dir), str(AUDIO_DIR))
        shutil.rmtree(backup_dir)
    else:
        os.replace(str(next_dir), str(AUDIO_DIR))

    total_size = sum(path.stat().st_size for path in AUDIO_DIR.glob("*.mp3"))
    print(
        "Done: %d voice files + %d ambience files, %.2f MB, %.1fs"
        % (len(line_map), len(ambience_map), total_size / 1024 / 1024, time.time() - started)
    )


if __name__ == "__main__":
    try:
        main()
    except Exception as error:  # noqa: BLE001
        print("ERROR: %s" % error, file=sys.stderr)
        sys.exit(1)
