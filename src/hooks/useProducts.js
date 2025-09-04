import { useEffect, useState } from 'react'


export default function useProducts() {
const [products, setProducts] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


useEffect(() => {
let isMounted = true
async function fetchProducts() {
setLoading(true)
setError(null)
try {
const res = await fetch('https://dummyjson.com/products')
if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`)
const data = await res.json()
if (isMounted) setProducts(data.products || [])
} catch (e) {
if (isMounted) setError(e.message)
} finally {
if (isMounted) setLoading(false)
}
}
fetchProducts()
return () => { isMounted = false }
}, [])


return { products, loading, error }
}