import json,glob,os
fist=json.load(open('/home/claude/sc/pk/fist.json'))
o='// Tallow: the sculptures, packed. Made with the scripts described in how-we-make-games.md, not by hand.\nconst SCULPT={\n'
for f in ['fist']+sorted(os.path.basename(x)[:-5] for x in glob.glob('/home/claude/sc/pk/*.json') if 'fist' not in x): o+=f+':'+open(f'/home/claude/sc/pk/{f}.json').read()+',\n'
open('/mnt/user-data/outputs/tallow/sculpts.js','w').write(o+'};\n');print(len(o)//1024,'KB')
