"""Ajusta o robo.py: EXTRA=1 soma clientes novos à lista de hoje, sem apagar os que já estão nela. Pode rodar várias vezes."""
import sys
p=sys.argv[1]; t=open(p,encoding='utf8').read()
T=[("    if len(sys.argv)<2 and any(d['dia']==hoje","    EX=os.environ.get('EXTRA')=='true'\n    if not EX and len(sys.argv)<2 and any(d['dia']==hoje"),
   ("[dict(dia=hoje,clientes=E)]","[dict(dia=hoje,clientes=E+([c for d in D if d['dia']==hoje for c in d['clientes']] if EX else []))]"),
   ("random.seed(hoje)","random.seed(hoje+os.environ.get('EXTRA',''))")]
if "EX=os.environ" not in t:
    for a,b in T:
        assert t.count(a)==1,a; t=t.replace(a,b)
    open(p,'w',encoding='utf8',newline='').write(t)
print('ajuste ok')
