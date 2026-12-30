"""Prépare les fichiers de départ téléchargeables après la génération HTML."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from supports import build_supports

build_supports()

root = Path(__file__).resolve().parent
out = root.parent / 'docs' / 'exemples'

data = """[
  { "id": "ada", "name": "Ada", "completed": 2 },
  { "id": "lin", "name": "Lin", "completed": 0 }
]"""
(out / 'eleves.json').write_text(data + '\n')

def pack(name, files):
    with ZipFile(out / (name + '.zip'), 'w', ZIP_DEFLATED) as z:
        for path, content in files.items():
            z.writestr(path, content)

pack('compteurs', {str(p.relative_to(out)):p.read_bytes() for p in [*out.glob('0*.html'), *(out/'lib'/name for name in ('react19.js', 'jsx.js', 'LICENCES.txt'))]})
# Les fichiers de départ sont autonomes. Aucun accès aux corrigés du formateur.
for name in ('depart', 'api'):
    folder = root / 'departs' / name
    paths = ['api.js', 'vite.config.js'] if name == 'api' else [
        'package.json', 'index.html', 'vite.config.js', 'src/main.jsx', 'src/Counter.jsx', 'src/style.css'
    ]
    pack(name, {path: (folder / path).read_bytes() for path in paths})

labs = root / 'ateliers'
pack('ateliers', {str(p.relative_to(labs)):p.read_bytes()
    for p in [*labs.glob('*'), *(labs/'src').rglob('*')]
    if p.is_file() and p.suffix in ('.js','.jsx','.html','.css','.md','.json')
    and not any(part.lower() in {'correction','corrections','solution','solutions'} for part in p.relative_to(labs).with_suffix('').parts)})
preview = out/'ateliers'
preview.mkdir(exist_ok=True)
for file in ['app.css', 'app.js', 'licences.md']:
    (preview/file).write_bytes((labs/'dist'/file).read_bytes())
# Le script autonome fonctionne aussi lorsque le cours est ouvert depuis le disque.
html = (labs/'dist/index.html').read_text().replace('type="module" crossorigin','defer').replace('stylesheet" crossorigin','stylesheet"')
(preview/'index.html').write_text(html)
