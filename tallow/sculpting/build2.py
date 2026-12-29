import json,glob,os
o='// Tallow: every creature, packed. Made by melting the shapes in models.js, more-foes.js and beasts.js together\n// (see how-we-make-games.md). Change a creature there and this has to be made again, or the old one is what you see.\nconst WHOLE={\n';n=0
for x in sorted(glob.glob('/home/claude/sc/mk/*.json')): o+=os.path.basename(x)[:-5]+':'+open(x).read()+',\n'
open('/mnt/user-data/outputs/tallow/creatures.js','w').write(o+'};\n');print(len(o)//1024,'KB')
