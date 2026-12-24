import test from 'node:test'
import assert from 'node:assert/strict'
import { addProduct, available, calculateCount, calculateTotal, changeQuantity, restoreCart } from '../src/utils/cart.js'

const product = { id: '1', name: 'The Most Wanted', brand: 'Azzaro', image: '/assets/img/azzaro-most-wanted.jpg', price: 110, stock: 3 }

test('agregar productos y calcular cantidades y total', () => {
  const cart = addProduct([], product, 2)
  assert.equal(calculateCount(cart), 2)
  assert.equal(calculateTotal(cart), 220)
  assert.equal(available(cart, product), 1)
  assert.equal(calculateTotal(addProduct(cart, product, 1)), 330)
})

test('no se puede superar stock con adiciones repetidas', () => {
  const cart = addProduct([], product, 2)
  assert.strictEqual(addProduct(cart, product, 2), cart)
  assert.strictEqual(addProduct(cart, product, 0), cart)
  assert.strictEqual(addProduct(cart, product, 1.5), cart)
  assert.deepEqual(addProduct([], { ...product, stock: 0 }, 1), [])
})

test('modificar cantidad respeta cantidad mínima y stock', () => {
  const cart = addProduct([], product, 2)
  assert.equal(changeQuantity(cart, '1', 3)[0].count, 3)
  assert.equal(changeQuantity(cart, '1', 4)[0].count, 2)
  assert.equal(changeQuantity(cart, '1', 0)[0].count, 2)
})

test('persistencia y recuperación de datos inválidos', () => {
  const cart = addProduct([], product, 1)
  assert.deepEqual(restoreCart(JSON.stringify(cart)), cart)
  assert.deepEqual(restoreCart('datos incorrectos'), [])
  assert.deepEqual(restoreCart(JSON.stringify([{ ...product, count: 20 }])), [])
  assert.deepEqual(restoreCart(JSON.stringify([...cart, ...cart])), cart)
})