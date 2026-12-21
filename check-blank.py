#!/usr/bin/env python3
"""Blank-section heuristic on captured PNG screenshots (pure stdlib PNG decode).

Flags screenshots whose overall or per-band pixel variance is near-zero
(possible blank/broken sections), and reports file-size sanity.
"""
import glob, json, math, os, struct, zlib


def parse_png(path):
    with open(path, 'rb') as f:
        data = f.read()
    if data[:8] != b'\x89PNG\r\n\x1a\n':
        return None
    pos = 8
    idat = b''
    ihdr = None
    while pos < len(data):
        (length,) = struct.unpack_from('>I', data, pos)
        ctype = data[pos + 4:pos + 8]
        chunk = data[pos + 8:pos + 8 + length]
        pos += 12 + length
        if ctype == b'IHDR':
            ihdr = struct.unpack('>IIBBBBB', chunk)
        elif ctype == b'IDAT':
            idat += chunk
        elif ctype == b'IEND':
            break
    if not ihdr:
        return None
    w, h, bitdepth, color, comp, filt, interlace = ihdr
    if bitdepth != 8 or interlace != 0 or comp != 0 or filt != 0:
        return None
    raw = zlib.decompress(idat)
    if color == 2:
        bpp = 3
    elif color == 6:
        bpp = 4
    elif color == 0:
        bpp = 1
    elif color == 4:
        bpp = 2
    elif color == 3:
        return None  # palette not handled
    else:
        return None
    stride = w * bpp
    out = bytearray(h * stride)
    prev = bytearray(stride)
    p = 0
    for y in range(h):
        filter_ = raw[p]; p += 1
        line = bytearray(raw[p:p + stride]); p += stride
        if filter_ == 0:
            pass
        elif filter_ == 1:
            for i in range(bpp, stride):
                line[i] = (line[i] + line[i - bpp]) & 0xff
        elif filter_ == 2:
            for i in range(stride):
                line[i] = (line[i] + prev[i]) & 0xff
        elif filter_ == 3:
            for i in range(stride):
                a = line[i - bpp] if i >= bpp else 0
                line[i] = (line[i] + ((a + prev[i]) // 2)) & 0xff
        elif filter_ == 4:
            for i in range(stride):
                a = line[i - bpp] if i >= bpp else 0
                b = prev[i]
                c = prev[i - bpp] if i >= bpp else 0
                pp = a + b - c
                pa, pb, pc = abs(pp - a), abs(pp - b), abs(pp - c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                line[i] = (line[i] + pr) & 0xff
        out[y * stride:(y + 1) * stride] = line
        prev = line
    return w, h, bpp, bytes(out)


def stats(pixels, w, h, bpp):
    n = w * h
    # luminance per pixel
    lum = []
    for i in range(0, n * bpp, bpp):
        r = pixels[i]
        g = pixels[i + 1] if bpp > 1 else r
        bl = pixels[i + 2] if bpp > 2 else r
        lum.append(0.299 * r + 0.587 * g + 0.114 * bl)
    mean = sum(lum) / n
    var = sum((x - mean) ** 2 for x in lum) / n
    return mean, math.sqrt(var)


def band_stats(pixels, w, h, bpp, bands=6):
    res = []
    bh = h // bands
    for b in range(bands):
        y0 = b * bh; y1 = h if b == bands - 1 else (b + 1) * bh
        band = bytearray()
        for y in range(y0, y1):
            band += pixels[y * w * bpp:(y + 1) * w * bpp]
        _, sd = stats(bytes(band), w, y1 - y0, bpp)
        res.append(sd)
    return res


flagged = []
for path in sorted(glob.glob('screenshots/*/*/*.png')):
    rel = os.path.relpath(path)
    parsed = parse_png(path)
    size = os.path.getsize(path)
    if parsed is None:
        flagged.append((rel, f'undecodable png ({size} bytes)'))
        continue
    w, h, bpp, pixels = parsed
    mean, sd = stats(pixels, w, h, bpp)
    bands = band_stats(pixels, w, h, bpp)
    flat_bands = [i for i, sd_b in enumerate(bands) if sd_b < 3.0]
    note = ''
    if sd < 6.0:
        note = 'OVERALL NEAR-UNIFORM'
    elif flat_bands:
        note = f'FLAT BANDS: {flat_bands}'
    if note or size < 10000:
        flagged.append((rel, f'{size} bytes, overall_sd={sd:.1f}, bands={[round(x,1) for x in bands]} -> {note}'))

print(f"Checked {len(glob.glob('screenshots/*/*/*.png'))} screenshots")
if flagged:
    print("FLAGGED:")
    for f in flagged:
        print(' ', f)
else:
    print("No blank/near-uniform screenshots detected.")
