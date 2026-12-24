import { useEffect, useState } from 'react'

export function useRemoteData(loader, key) {
  const [retry, setRetry] = useState(0)
  const [result, setResult] = useState({ key: null, retry: -1, data: null, error: null, loading: true })
  useEffect(() => {
    let active = true
    setResult({ key, retry, data: null, error: null, loading: true })
    Promise.resolve().then(() => loader(key)).then(
      data => { if (active) setResult({ key, retry, data, error: null, loading: false }) },
      error => { if (active) setResult({ key, retry, data: null, error, loading: false }) },
    )
    return () => { active = false }
  }, [loader, key, retry])
  const refresh = () => setRetry(value => value + 1)
  if (result.key !== key || result.retry !== retry) return { loading: true, data: null, error: null, refresh }
  return { ...result, refresh }
}