"""Tranca e destranca os arquivos com a senha (AES-256-GCM, chave por PBKDF2). Nada aqui é secreto: sem a senha, os .cofre não abrem.
python cofre.py abrir PASTA | python cofre.py fechar PASTA   (senha na variável SENHA)"""
import os,sys,json,base64,hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
N=600000; AQ=os.path.dirname(os.path.abspath(__file__)); ESTADO=['robo.py','ramos.py','videos.py','dados/clientes.json','dados/ja-usados.json','dados/pos.json','dados/cidades.json']
b=lambda x:base64.b64encode(x).decode(); sal_p=AQ+'/sal.txt'
def chave():
    s=os.environ.get('SENHA','').strip()
    if len(s)<14: sys.exit('Senha ausente ou curta: use 14 letras ou mais.')
    if not os.path.exists(sal_p): open(sal_p,'w').write(b(os.urandom(16)))
    return hashlib.pbkdf2_hmac('sha256',s.encode(),base64.b64decode(open(sal_p).read()),N)
def fecha(k,nome,txt):
    iv=os.urandom(12); json.dump({'sal':open(sal_p).read(),'n':N,'iv':b(iv),'d':b(AESGCM(k).encrypt(iv,txt.encode(),nome.encode()))},open(f'{AQ}/{nome}','w'))
def abre(k,nome):
    j=json.load(open(f'{AQ}/{nome}')); return AESGCM(k).decrypt(base64.b64decode(j['iv']),base64.b64decode(j['d']),nome.encode()).decode()
if __name__=='__main__':
    m,P=sys.argv[1:3]; k=chave()
    if m=='abrir':
        for n,t in json.loads(abre(k,'estado.cofre')).items():
            assert n in ESTADO; os.makedirs(os.path.dirname(f'{P}/{n}') or P,exist_ok=True); open(f'{P}/{n}','w',encoding='utf8',newline='').write(t)
    else:
        L=lambda n:open(f'{P}/{n}',encoding='utf8').read()
        fecha(k,'estado.cofre',json.dumps({n:L(n) for n in ESTADO if os.path.exists(f'{P}/{n}')})); fecha(k,'lista.cofre',L('dados/clientes.json'))
    print(m,'ok')
