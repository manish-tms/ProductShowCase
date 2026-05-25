import './ProductCard.css';
import Card from '../Card/Card';

function ProductCard({ name, description, price, image, isOnSale=false, salePrice = price }) {
    return (
        <Card className = "product-card">
            <img 
                src={image} 
                alt={name} 
                className="product-image"
            />
            <div className="product-info">
            <h3>{name} {isOnSale && <span className="sale-badge">SALE</span>}</h3>
            <p>{description}</p>
            <span className="price-section">{
                isOnSale ? (
                    <><span className="original-price">$ {price}</span>
                    <span className="sale-price">$ {salePrice}</span></>
                ) : (
                    <span className="price">$ {price}</span>
                )
            }</span>
                <div className="button-group">
                <button onClick={() => alert(`Added ${name} to cart!`)} className="add-to-cart-btn">Add to Cart</button>
                <button onClick={() => alert(`Viewing details for ${name}`)} className="shop-now-btn">Shop Now</button>
                </div>
            </div>
        </Card>
    );
}

export default ProductCard;