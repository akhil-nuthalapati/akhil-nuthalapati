import json,base64
from pathlib import Path
def inline(data):
    return json.dumps(data,ensure_ascii=True).replace('<',r'\u003c')
def render():
    s=json.loads(Path('stats.json').read_text())
    s.pop('calendar')
    assets={n:'data:image/gif;base64,'+base64.b64encode(Path(n+'.gif').read_bytes()).decode() for n in ('hen','garden','train','bees','frog','village','fishing','mail')}
    page=Path('game.template').read_text(encoding='utf-8-sig')
    page=page.replace('__CODE__',Path('game.js').read_text(encoding='utf-8-sig')).replace('__TOWN__',inline(Path('Village.html').read_text(encoding='utf8'))).replace('__GIFS__',inline(assets)).replace('__DATA__',inline(s))
    Path('index.html').write_text(page,encoding='utf8')
if __name__=='__main__':render()
