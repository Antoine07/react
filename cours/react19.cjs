// Les démos fonctionnent aussi en file://, sans serveur de modules.
const fs = require('node:fs')
const { buildSync } = require('./ateliers/node_modules/esbuild')
const dependencies = ['react', 'react-dom', 'scheduler']
const notices = dependencies.map(name => {
  const path = './ateliers/node_modules/' + name
  return name + ' ' + require(path + '/package.json').version + '\n' +
    fs.readFileSync(__dirname + '/' + path + '/LICENSE', 'utf8')
})
buildSync({
  stdin: {
    contents: `window.React = require('react')
      window.ReactDOM = {
        version: require('react-dom').version,
        createRoot: require('react-dom/client').createRoot,
        hydrateRoot: require('react-dom/client').hydrateRoot,
        useFormStatus: require('react-dom').useFormStatus
      }`,
    resolveDir: __dirname + '/ateliers'
  },
  bundle: true, minifyWhitespace: true,
  define: { 'process.env.NODE_ENV': '"development"' },
  banner: { js: '/*!\n' + notices.join('\n') + '\n*/' },
  outfile: __dirname + '/../docs/exemples/lib/react19.js'
})

const licensePath = __dirname + '/../docs/exemples/lib/LICENCES.txt'
const transformerLicense = fs.readFileSync(licensePath, 'utf8').split('\nreact ')[0].trimEnd()
fs.writeFileSync(licensePath, transformerLicense + '\n\n' + notices.join('\n').trimEnd() + '\n')
