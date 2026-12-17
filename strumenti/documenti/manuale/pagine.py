# Calcola la pagina di ogni titolo dal PDF. Uso: pagine.py file.pdf heads.json out.json
import sys,json,subprocess,re
pdf,hj,out=sys.argv[1:4]; heads=json.load(open(hj))
n=int(re.search(r'Pages:\s+(\d+)',subprocess.run(['pdfinfo',pdf],capture_output=True,text=True).stdout).group(1))
norm=lambda s:re.sub(r'\s+',' ',s.replace('’',"'").replace('‘',"'")).strip()
txt=[norm(subprocess.run(['pdftotext','-f',str(i),'-l',str(i),'-layout',pdf,'-'],capture_output=True,text=True).stdout) for i in range(1,n+1)]
# salta copertina e indice: trova la pagina dove il primo titolo compare non in una riga dell'indice
res={}; cur=None
for i,h in enumerate(heads):
    key=norm(h)[:45]
    start=cur if cur is not None else 0
    found=None
    for pg in range(start,n):
        if key in txt[pg]:
            if cur is None and re.search(re.escape(key)+r' ?\.{3,}|'+re.escape(key)+r' +\d+\s*$',txt[pg]) : continue
            if cur is None and 'Indice' in txt[pg][:200]: continue
            found=pg; break
    if found is None: found=start
    cur=found; res[str(i)]=found+1
json.dump(res,open(out,'w')); print('ok',len(res))
