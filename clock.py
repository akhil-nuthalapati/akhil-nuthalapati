from datetime import datetime,timezone,timedelta
from pathlib import Path
import shutil
h=datetime.now(timezone(timedelta(hours=5,minutes=30))).hour
i=next((i for i,(a,b) in enumerate([(5,8),(8,12),(12,14),(14,17),(17,19),(19,23)]) if a<=h<b),6)
shutil.copyfile(f'routines/{i}.gif','now.gif')
