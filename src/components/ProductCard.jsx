import "../../src/index.css";

const ProductCard = ({ product, openQuickView }) => {
  return (
    <div className="product-card" onClick={() => openQuickView(product)}>
      <img src={product.productImage} alt={product.productName} />
      <h5>{product.productName}</h5>
      <p>${product.productPrice}</p>
    </div>
  );
};

export default ProductCard;
