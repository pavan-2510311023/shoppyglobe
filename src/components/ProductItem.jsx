import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice'


export default function ProductItem({ product }) {
const dispatch = useDispatch()
const { id, title, price, thumbnail, rating } = product


return (
<article className="card">
<img src={thumbnail} alt={title} loading="lazy" />
<div className="content">
<h3 style={{ margin: 0 }}>{title}</h3>
<div className="price">${price}</div>
<div style={{ fontSize: '0.9rem', color: '#9ca3af' }}>⭐ {rating}</div>
<div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
<Link className="btn" to={`/product/${id}`}>View</Link>
<button className="btn" onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
</div>
</div>
</article>
)
}


ProductItem.propTypes = {
product: PropTypes.shape({
id: PropTypes.number.isRequired,
title: PropTypes.string.isRequired,
price: PropTypes.number.isRequired,
thumbnail: PropTypes.string,
rating: PropTypes.number,
}).isRequired,
}