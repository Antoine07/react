// Reconstruire la page autonome avec les dépendances déjà verrouillées de la sandbox.
const fs = require('node:fs')
const path = require('node:path')
const modules = path.resolve(__dirname, '../../../sandbox-react/node_modules')
const { buildSync } = require(path.join(modules, 'esbuild'))
const { outputFiles, metafile } = buildSync({
  absWorkingDir: __dirname,
  entryPoints: ['main.jsx'],
  nodePaths: [modules],
  jsx: 'automatic',
  bundle: true,
  minify: true,
  supported: { 'template-literal': false },
  metafile: true,
  write: false,
  define: { 'process.env.NODE_ENV': '"production"' },
})

// Conserver les licences même lorsque la page est copiée seule.
const packages = new Set()
for (const input of Object.keys(metafile.inputs)) {
  const match = input.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/)
  if (match) packages.add(match[1])
}
const notices = [...packages].sort().map((name) => {
  const folder = path.join(modules, name)
  const license = fs.readdirSync(folder).find((file) => /^licen[cs]e(\.md|\.txt)?$/i.test(file))
  if (!license) throw new Error('Licence introuvable pour ' + name)
  return name + '\n' + fs.readFileSync(path.join(folder, license), 'utf8')
})
const style = fs.readFileSync(path.join(__dirname, 'style.css'), 'utf8')
const script = outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const page = [
  '<!doctype html><html lang="fr"><head><meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1">',
  '<title>TanStack Router · useNavigate</title>',
  '<style>',
  style,
  '</style></head><body><div id="root"></div>',
  '<script>',
  script,
  '</script>',
  '<!--',
  notices.join('\n\n').replaceAll('--', '–'),
  '-->',
  '</body></html>',
].join('\n')
fs.writeFileSync(path.resolve(__dirname, '../../../docs/exemples/use-navigate.html'), page + '\n')
