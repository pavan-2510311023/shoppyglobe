import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartCount } from '../redux/cartSlice'


export default function Header() {
const count = useSelector(selectCartCount)


return (
<header className="header">
<Link to="/" className="brand">Shoppy<strong>Globe</strong></Link>
<nav className="nav">
<NavLink to="/" end>Home</NavLink>
<NavLink to="/cart">Cart</NavLink>
<NavLink to="/checkout">Checkout</NavLink>
<Link to="/cart" className="cart-badge" aria-label={`Cart items: ${count}`}>
<span>🛒</span>
<span>{count}</span>
</Link>
</nav>
</header>
)
}