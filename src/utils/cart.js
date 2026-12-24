export const calculateTotal = cart => cart.reduce((total, item) => total + item.price * item.count, 0)
export const calculateCount = cart => cart.reduce((total, item) => total + item.count, 0)
export const available = (cart, product) => Math.max(0, product.stock - (cart.find(item => item.id === product.id)?.count || 0))

export function addProduct(cart, product, count) {
  if (!Number.isInteger(count) || count < 1 || count > available(cart, product)) return cart
  const existing = cart.find(item => item.id === product.id)
  if (!existing) return [...cart, { ...product, count }]
  return cart.map(item => item.id === product.id ? { ...product, count: item.count + count } : item)
}

export function changeQuantity(cart, id, count) {
  return cart.map(item => {
    if (item.id !== id || !Number.isInteger(count) || count < 1 || count > item.stock) return item
    return { ...item, count }
  })
}

export function restoreCart(raw) {
  try {
    const values = JSON.parse(raw || '[]')
    if (!Array.isArray(values)) return []
    const seen = new Set()
    return values.filter(item => {
      const valid = item && typeof item.id === 'string' && typeof item.name === 'string' &&
        typeof item.image === 'string' && typeof item.brand === 'string' &&
        Number.isFinite(item.price) && item.price > 0 && Number.isInteger(item.stock) &&
        Number.isInteger(item.count) && item.count > 0 && item.count <= item.stock &&
        !seen.has(item.id)
      if (valid) seen.add(item.id)
      return valid
    })
  } catch {
    return []
  }
}

export const money = value => `US$ ${Number(value).toFixed(2)}`