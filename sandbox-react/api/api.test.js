// @vitest-environment node
import { expect, test } from 'vitest'
import { api } from './api.js'

async function callApi(url, token, body) {
  const req = Object.assign(body ? [JSON.stringify(body)] : [], {
    url: '/api/' + url, method: body ? 'POST' : 'GET',
    headers: token ? { authorization: 'Bearer ' + token } : {}
  })
  const response = {}
  await api(req, {
    writeHead(status) { response.status = status },
    end(json) { response.data = JSON.parse(json) }
  })
  return response
}

test('la liste exige une session valide et le rôle prof', async () => {
  expect((await callApi('eleves')).status).toBe(401)
  const visitor = await callApi('login', null, { username: 'visiteur', code: 'atelier' })
  expect((await callApi('eleves', visitor.data.token)).status).toBe(403)
  expect((await callApi('eleves/ada/validation', visitor.data.token, {})).status).toBe(403)
})

test('le serveur conserve les validations et impose le plafond', async () => {
  const login = await callApi('login', null, { username: 'prof', code: 'atelier' })
  const { token } = login.data
  for (let i = 0; i < 4; i++) {
    await callApi('eleves/ada/validation', token, {})
  }
  const list = await callApi('eleves', token)
  expect(list.status).toBe(200)
  expect(list.data.map(e => e.completed)).toEqual([5, 0])
})
