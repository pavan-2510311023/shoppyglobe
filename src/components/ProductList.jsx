import { useMemo, useState } from 'react'
import useProducts from '../hooks/useProducts'
import ProductItem from './ProductItem'


export default function ProductList() {
const { products, loading, error } = useProducts()
const [query, setQuery] = useState('')


const filtered = useMemo(() => {
const q = query.trim().toLowerCase()
if (!q) return products
return products.filter(p =>
[p.title, p.category, p.brand].some(v => String(v).toLowerCase().includes(q))
)
}, [products, query])


if (loading) return <div>Loading products…</div>
if (error) return <div role="alert">Error: {error}</div>


return (
<div className="container">
<div className="searchbar" style={{ marginBottom: '1rem' }}>
<input
placeholder="Search products, brand, category…"
value={query}
onChange={e => setQuery(e.target.value)}
aria-label="Search products"
/>
</div>


{filtered.length === 0 ? (
<div className="empty">No products match your search.</div>
) : (
<div className="grid">
{filtered.map(p => (
<ProductItem key={p.id} product={p} />
))}
</div>
)}
</div>
)
}