import { Link } from 'react-router-dom'


export default function NotFound() {
return (
<section className="container">
<div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
<h1 style={{ marginTop: 0 }}>404 – Not Found</h1>
<p>The page you are looking for does not exist.</p>
<Link className="btn" to="/">Go Home</Link>
</div>
</section>
)
}