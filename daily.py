import subprocess,sys,json,re,datetime
from pathlib import Path
from PIL import Image
import refresh,scenes
def run(*args):
    subprocess.run(args,check=True)
refresh.main()
stats=json.loads(Path('stats.json').read_text())
scenes.stats=stats
scenes.make('garden',45,100,scenes.garden)
scenes.make('fishing',84,90,scenes.pond)
run(sys.executable,'hen.py')
run('node','build.cjs')
run('node','shoot.cjs')
run('ffmpeg','-y','-loglevel','error','-framerate','10','-i','frames/frame%03d.png','-frames:v','160','-vf','split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=bayer','-loop','0','village.gif')
for item in ['garden','fishing','hen','village']:
    with Image.open(item+'.gif') as im:
        assert im.width==960 and im.n_frames>10, item
        im.seek(im.n_frames-1)
        im.load()
days=json.loads(Path('days.json').read_text())
assert len(days)==stats['active'] and sum(v['count'] for v in days)==stats['total']
readme=Path('README.md')
date=datetime.date.fromisoformat(stats['through']).strftime('%B %d, %Y')
summary=f"_{date} · {stats['active']} active days · {stats['total']} contributions in the public calendar_"
md,n=re.subn(r'<!-- activity -->.*?<!-- end -->','<!-- activity -->\n'+summary+'\n<!-- end -->',readme.read_text(encoding='utf8'),flags=re.S)
assert n==1
readme.write_text(md,encoding='utf8')
run(sys.executable,'game.py')
