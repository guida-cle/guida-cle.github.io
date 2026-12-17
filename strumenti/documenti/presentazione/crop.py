# Ritaglia gli schemi del manuale togliendo il titolo in alto, per usarli nelle slide.
# Uso: crop.py <cartella-immagini-del-manuale> <cartella-uscita>
import glob, os, sys
from PIL import Image
import numpy as np
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
for f in sorted(glob.glob(os.path.join(src, 'f*.png'))):
    im = Image.open(f).convert('RGB'); a = np.asarray(im)
    nonwhite = (a.min(axis=2) < 235).any(axis=1)
    rows = np.where(nonwhite)[0]
    s = rows[0]; e = s
    while e < len(nonwhite) and nonwhite[e]: e += 1
    n = e
    while n < len(nonwhite) and not nonwhite[n]: n += 1
    top = max(e, n - 30)
    last = rows[-1]
    im.crop((0, top, im.width, min(im.height, last + 30))).save(os.path.join(out, os.path.basename(f)))
