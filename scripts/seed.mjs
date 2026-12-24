import { readFile } from 'node:fs/promises'
import { applicationDefault, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

const projectId = process.argv[2]
if (!projectId) {
  console.error('Uso: npm run seed -- ID_DE_TU_PROYECTO')
  process.exit(1)
}
const emulator = Boolean(process.env.FIRESTORE_EMULATOR_HOST)
if (emulator && !projectId.startsWith('demo-')) {
  throw new Error('Para cargar datos de prueba, usá un proyecto demo-* en el emulador.')
}
const app = initializeApp(emulator ? { projectId } : { projectId, credential: applicationDefault() })
const db = getFirestore(app)
const products = JSON.parse(await readFile(new URL('./products.seed.json', import.meta.url), 'utf8'))

let added = 0
for (const { id, ...product } of products) {
  const ref = db.collection('products').doc(id)
  // Do not overwrite an existing catalog or its stock.
  if (!(await ref.get()).exists) {
    await ref.create(product)
    added++
  }
}
console.log(`Catálogo inicializado en ${projectId}: ${added} nuevos perfumes de ${products.length}.`)