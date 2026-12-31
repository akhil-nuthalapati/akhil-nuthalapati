from pathlib import Path
import os, json, re, urllib.request, datetime, time
from html.parser import HTMLParser

USER='akhil-nuthalapati'
def fetch(url):
    for attempt in range(3):
        try:
            req=urllib.request.Request(url,headers={'User-Agent':'Akhil-profile-village','Accept-Language':'en-US'})
            if url.startswith('https://api.github.com/') and os.getenv('GH_TOKEN'):
                req.add_header('Authorization','Bearer '+os.environ['GH_TOKEN'])
            with urllib.request.urlopen(req,timeout=35) as response:
                return response.read().decode()
        except OSError:
            if attempt==2: raise
            time.sleep(3)

class Calendar(HTMLParser):
    def __init__(self):
        super().__init__()
        self.dates={}
        self.labels={}
        self.current=None
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='td' and 'data-date' in a:
            self.dates[a['id']]=(a['data-date'],int(a['data-level']))
        if tag=='tool-tip': self.current=a.get('for')
    def handle_data(self,text):
        if self.current:
            n=re.search(r'(No|[0-9,]+) contributions? on',text)
            if n:self.labels[self.current]=int(n[1].replace('No','0').replace(',',''))
    def handle_endtag(self,tag):
        if tag=='tool-tip':self.current=None

def main():
    c=Calendar()
    c.feed(fetch('https://github.com/users/'+USER+'/contributions'))
    dates=sorted((day,c.labels[k],level) for k,(day,level) in c.dates.items())
    assert 365<=len(dates)<=371 and all(0<=l<=4 for d,n,l in dates)
    end=datetime.date.fromisoformat(dates[-1][0])
    assert abs((datetime.datetime.now(datetime.timezone.utc).date()-end).days)<=2
    assert all(datetime.date.fromisoformat(v[0])==end-datetime.timedelta(days=i) for i,v in enumerate(reversed(dates)))
    days=[{'date':d,'count':n} for d,n,l in dates if n]
    assert days
    streak=0
    for d,n,l in reversed(dates if dates[-1][1] else dates[:-1]):
        if not n:break
        streak+=1
    tree=json.loads(fetch('https://api.github.com/repos/'+USER+'/LeetCode/git/trees/HEAD?recursive=1'))
    assert not tree['truncated']
    solutions=[item for item in tree['tree'] if item['type']=='blob' and item['path'].lower().endswith(('.java','.cpp','.py','.sql','.c','.js','.go','.ts'))]
    assert solutions
    projects=[]
    for page in range(1,11):
        repos=json.loads(fetch(f'https://api.github.com/users/{USER}/repos?type=owner&per_page=100&page={page}'))
        projects.extend(r for r in repos if not r['fork'] and not r['archived'] and r['name']!=USER)
        if len(repos)<100: break
    stats=dict(calendar=dates,total=sum(n for d,n,l in dates),active=len(days),through=str(end),streak=streak,projects=len(projects),files=len(solutions))
    projects.sort(key=lambda r:r['created_at'])
    stats['repos']=[dict(name=r['name'],stars=r['stargazers_count'],created=r['created_at'][:10]) for r in projects]
    stats['stars']=sum(r['stargazers_count'] for r in projects)
    stats['problems']=len({v['path'].split('/')[0] for v in solutions if re.match(r"^\d+-",v['path'])})
    start=end-datetime.timedelta(days=end.weekday())
    stats['weekStart']=str(start)
    stats['commits']=0
    from urllib.parse import quote
    from urllib.error import HTTPError
    latest=('','','')
    for repo in sorted(projects,key=lambda r:r['pushed_at'] or '',reverse=True):
        if (repo['pushed_at'] or '')[:10]<str(start) and latest[0]:break
        for page in range(1,11):
            since=('&since='+str(start)+'T00:00:00Z') if latest[0] else ''
            url='https://api.github.com/repos/'+USER+'/'+quote(repo['name'])+'/commits?author='+USER+'&per_page=100&page='+str(page)+since
            try: items=json.loads(fetch(url))
            except HTTPError as exc:
                if exc.code==409:break
                raise
            for item in items:
                stamp=item['commit']['committer']['date']
                if stamp[:10]>=str(start): stats['commits']+=1
                latest=max(latest,(stamp,repo['name'],item['commit']['message'].splitlines()[0][:124]))
            if len(items)<100 or items[-1]['commit']['committer']['date'][:10]<str(start):break
    stats['last']=list(latest)
    print({k:v for k,v in stats.items() if k not in ('calendar','repos')})
    Path('stats.json').write_text(json.dumps(stats,indent=2)+'\n')
    Path('days.json').write_text(json.dumps(days,indent=2)+'\n')
if __name__=='__main__':main()

