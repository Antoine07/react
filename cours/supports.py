"""Archives autonomes des démonstrations de navigation et de connexion."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

def build_supports():
    course = Path(__file__).resolve().parent
    destination = course.parent / 'docs' / 'exemples'
    common = ['README.md', 'package.json', 'package-lock.json', 'index.html',
              'vite.config.js', 'src/main.jsx']
    renewal = ['server.js', 'src/client.js', 'COURS.md']
    for name, extra in {
        'mini-blog': ['src/style.css'],
        'jwt-minimal': ['server.js'],
        'jwt-tanstack-minimal': ['server.js', 'scripts/wait-api.js'],
        'jwt-refresh-minimal': renewal,
        'jwt-docker-cors': renewal + ['.dockerignore', 'compose.yaml', 'nginx.conf',
                                     'Dockerfile.web', 'Dockerfile.api'],
    }.items():
        with ZipFile(destination / (name + '.zip'), 'w') as archive:
            for filename in common + extra:
                data = (course / 'departs' / name / filename).read_bytes()
                archive.writestr(ZipInfo(name + '/' + filename), data, ZIP_DEFLATED)

if __name__ == '__main__':
    build_supports()
