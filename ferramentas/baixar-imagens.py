#!/usr/bin/env python3
"""Baixa as fotos do Pexels usadas na LP para assets/img/ e troca os links do CDN por arquivos locais.

Uso (na pasta do site):  python3 ferramentas/baixar-imagens.py
Precisa de Python 3 e, para gerar WebP, do Pillow (pip install pillow). Sem Pillow, salva em .jpg.

As fotos são do Pexels (licença gratuita, uso comercial permitido, sem atribuição obrigatória).
"""
import json, pathlib, re, sys, urllib.request, io

RAIZ = pathlib.Path(__file__).resolve().parent.parent
cfg = json.loads((RAIZ / 'ferramentas/imagens.json').read_text())
try:
    from PIL import Image
    EXT = 'webp'
except ImportError:
    Image = None
    EXT = 'jpg'
    print('Pillow não encontrado: salvando em .jpg (pip install pillow para WebP).')

destino = RAIZ / 'assets/img'
destino.mkdir(parents=True, exist_ok=True)
falhas = []
for pid in cfg['ids']:
    for w in cfg['larguras']:
        alvo = destino / f'px-{pid}-{w}.{EXT}'
        if alvo.exists():
            continue
        url = f'https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w={w}'
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            dados = urllib.request.urlopen(req, timeout=60).read()
            if Image:
                Image.open(io.BytesIO(dados)).convert('RGB').save(alvo, 'WEBP', quality=78, method=4)
            else:
                alvo.write_bytes(dados)
            print('ok', alvo.name)
        except Exception as e:
            falhas.append((pid, w, str(e)))
            print('FALHOU', pid, w, e)

if falhas:
    print('\nAlgumas fotos falharam. Os links do CDN foram mantidos. Rode de novo depois.')
    sys.exit(1)

padrao = re.compile(r'https://images\.pexels\.com/photos/(\d+)/pexels-photo-\d+\.jpeg\?auto=compress&cs=tinysrgb&w=(\d+)')
for nome in ['index.html']:
    p = RAIZ / nome
    txt = padrao.sub(lambda m: f'assets/img/px-{m[1]}-{m[2]}.{EXT}', p.read_text(encoding='utf-8'))
    txt = txt.replace('<link rel="preconnect" href="https://images.pexels.com">\n', '')
    p.write_text(txt, encoding='utf-8')
print('\nPronto: fotos em assets/img/ e index.html apontando para os arquivos locais.')
