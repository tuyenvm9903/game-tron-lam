#!/usr/bin/env python3
"""Xóa nền trắng spritesheet + cắt bàn trùng (hàng ngồi bàn)."""
from PIL import Image
import numpy as np
import sys

path = sys.argv[1] if len(sys.argv) > 1 else 'public/assets/employee-sheet.png'
im = Image.open(path).convert('RGBA')
arr = np.array(im, dtype=np.float32)
r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
white = (r > 232) & (g > 232) & (b > 232)
dist = np.maximum.reduce([255 - r, 255 - g, 255 - b])
arr[..., 3] = np.where(white, 0, np.clip(dist * 3, 0, 255))
out = Image.fromarray(arr.astype(np.uint8), 'RGBA')

W, H = out.size
fw, fh = 256, 192
crop_h = 138
canvas = Image.new('RGBA', (W, H), (0, 0, 0, 0))
for row in range(4):
    for col in range(4):
        x0, y0 = col * fw, row * fh
        frame = out.crop((x0, y0, x0 + fw, y0 + fh))
        if row >= 1:
            cropped = frame.crop((0, 0, fw, crop_h))
            new_frame = Image.new('RGBA', (fw, fh), (0, 0, 0, 0))
            new_frame.paste(cropped, (0, 0))
            frame = new_frame
        canvas.paste(frame, (x0, y0))

canvas.save(path, 'PNG', optimize=True)
print('OK', path)
