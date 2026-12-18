#!/usr/bin/env python3
"""Spectral sanity check for every mastered dialogue file.

Guards against the Nyquist-resonance bug that made the 24 kHz Edge TTS source
sound harsh/buzzy when an unsafe 12 kHz low-pass was applied.
"""

import argparse
import concurrent.futures
import json
import re
import statistics
import subprocess
from pathlib import Path

import numpy as np


ROOT = Path(__file__).resolve().parent.parent


def load_map():
    text = (ROOT / "js" / "audio-map.js").read_text(encoding="utf-8")
    payload = text.split("window.SoundPostAudioMap = ", 1)[1].rsplit(";", 1)[0]
    return json.loads(payload)


def analyze(item):
    key, filename = item
    path = ROOT / "assets" / "audio" / filename
    raw = subprocess.check_output(
        ["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", "44100", "-"]
    )
    samples = np.frombuffer(raw, dtype="<f4").astype(np.float64)
    spectrum = np.abs(np.fft.rfft(samples * np.hanning(len(samples)))) ** 2
    freqs = np.fft.rfftfreq(len(samples), 1.0 / 44100)
    total = float(spectrum.sum()) + 1e-12
    centroid = float((spectrum * freqs).sum() / total)
    hi8k = float(spectrum[freqs > 8000].sum() / total * 100)
    peak = float(np.max(np.abs(samples)))
    return key, centroid, hi8k, peak


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--workers", type=int, default=10)
    parser.add_argument("--sample", type=int, default=0, help="check only N random files")
    args = parser.parse_args()

    audio_map = load_map()
    items = list(audio_map["lines"].items())
    if args.sample and args.sample < len(items):
        rng = np.random.default_rng(20261218)
        indexes = sorted(rng.choice(len(items), size=args.sample, replace=False).tolist())
        items = [items[index] for index in indexes]

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as executor:
        results = list(executor.map(analyze, items))

    centroids = [row[1] for row in results]
    hi8k = [row[2] for row in results]
    peaks = [row[3] for row in results]
    bad = [
        row
        for row in results
        if row[1] > 5000 or row[2] > 6.0 or row[3] > 0.95
    ]
    print(
        "Checked %d files | centroid median %.0f Hz, max %.0f Hz | >8kHz median %.2f%%, max %.2f%% | peak max %.3f"
        % (
            len(results),
            statistics.median(centroids),
            max(centroids),
            statistics.median(hi8k),
            max(hi8k),
            max(peaks),
        )
    )
    if bad:
        print("Suspicious files:")
        for key, centroid, high, peak in sorted(bad, key=lambda row: row[2], reverse=True)[:20]:
            print("  %.2f%% hi8k | centroid %.0f | peak %.3f | %s" % (high, centroid, peak, key[:90]))
        raise SystemExit(1)
    print("Audio spectral check passed: no harsh high-frequency resonance detected.")


if __name__ == "__main__":
    main()
