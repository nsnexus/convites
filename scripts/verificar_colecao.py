"""Verifica o catálogo e as mídias com SQLite, Python 3 e ffprobe."""
import json
import sqlite3
import subprocess
from pathlib import Path

db = sqlite3.connect(':memory:')
db.execute('PRAGMA foreign_keys=ON')
for arquivo in sorted(Path('migrations').glob('*.sql')):
    db.executescript(arquivo.read_text())
db.execute("UPDATE modelos SET nome='Personalizado' WHERE id='atelie01'")
db.executescript(Path('migrations/0009_colecao.sql').read_text())
assert db.execute("SELECT nome FROM modelos WHERE id='atelie01'").fetchone() == ('Personalizado',)
assert not db.execute('PRAGMA foreign_key_check').fetchall()
dados = json.loads(Path('public/modelos/modelos.json').read_text())
modelos = {m['id']: m for m in dados['modelos']}
assert set(modelos) == {r[0] for r in db.execute('SELECT id FROM modelos WHERE ativo AND NOT exclusivo')}
novos = [m for m in modelos.values() if m['id'].startswith('atelie')]
assert len(novos) == 30 and len({m['nome'] for m in novos}) == 30
for m in modelos.values():
    for campo in ['poster','video','mascara']:
        if m[campo]:
            assert Path('public'+m[campo]).is_file(),m[campo]
for m in novos:
    assert len(m['id']) == 8 and m['id'].isalnum()
    video = subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0',
        '-show_entries','stream=codec_name,width,height,r_frame_rate,nb_frames','-of','json','public'+m['video']])
    t = json.loads(video)['streams'][0]
    assert (t['codec_name'],t['width'],t['height'],t['r_frame_rate'],t['nb_frames']) == ('h264',720,1280,'24/1','120')
    assert m['inicio'] < 120 and (m['tipo'] != 'selo' or len(m['quadros']) == 120)
    for x,y,w,h in m['quadros']:
        assert x>=0 and y>=0 and x+w<=1 and y+h<=1 and abs(w*720-h*1280)<.01
print(f"{len(modelos)} modelos, {len(novos)} novos. Migrações, mídia e coordenadas válidas.")
