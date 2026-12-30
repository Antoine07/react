"""Construit l’archive des fichiers de départ du module TypeScript."""
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parents[2]
student = root / 'sandbox-typescript'
target = root / 'docs/typescript/sandbox-typescript.zip'
files = [
    '.dockerignore', 'Dockerfile', 'compose.yaml', 'start.sh', 'README.md',
    'package.json', 'package-lock.json', 'tsconfig.json', 'vite.config.ts',
    'index.html', 'preview.html', 'activities.json', 'api/server.js',
    'src/example.css', 'src/workspace.css', 'src/main.tsx', 'src/preview.tsx',
]
for task in json.loads((student / 'activities.json').read_text()):
    folder = 'exercices/' + task['id'] + '/'
    names = ['index.html', 'main.jsx', 'client.js'] if task['id'] == '10' else [task['file']]
    files.extend(folder + name for name in ['README.md', *names])
data = {}
for name in files:
    path = (student / name).resolve()
    if not path.is_relative_to(student) or path.suffix not in ('', '.md', '.yaml', '.sh', '.json', '.ts', '.js', '.jsx', '.html', '.css', '.tsx'):
        raise ValueError(name)
    data['sandbox-typescript/' + name] = path.read_bytes()
target.parent.mkdir(parents=True, exist_ok=True)
with ZipFile(target, 'w') as archive:
    for name, content in data.items():
        archive.writestr(ZipInfo(name), content, ZIP_DEFLATED)
print(target.name, len(data), 'fichiers')
