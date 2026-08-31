function ProductCard(props) {
  return (
    <div className="product-card">
      <img src={props.image} alt={props.title} className="product-image" />
      <span className="product-category">{props.category}</span>
      <h3>{props.title}</h3>
      <p>{props.description}</p>
      <div className="product-footer">
        <span className="product-price">{props.price}</span>
        <button className="btn">View Details</button>
      </div>
    </div>
  );
}

export default ProductCard;