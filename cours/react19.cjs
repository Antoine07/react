// À lancer après npm ci dans ateliers pour actualiser la démo des formulaires.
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
        createRoot: require('react-dom/client').createRoot,
        useFormStatus: require('react-dom').useFormStatus
      }`,
    resolveDir: __dirname + '/ateliers'
  },
  bundle: true, minify: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  banner: { js: '/*!\n' + notices.join('\n') + '\n*/' },
  outfile: __dirname + '/../docs/exemples/lib/react19.js'
})
