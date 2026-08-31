import ProductCard from './ProductCard';

function ProductsSection() {
  return (
    <section className="products-section" id="products">
      <h2>Our Products</h2>
      <div className="products-grid">
        <ProductCard 
          title="Laptop" 
          price="$900" 
          category="Computers" 
          description="High performance laptop for work and gaming."
          image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
        />
        <ProductCard 
          title="Headphones" 
          price="$120" 
          category="Electronics" 
          description="Noise-canceling wireless headphones."
          image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
        />
        <ProductCard 
          title="Smart Watch" 
          price="$200" 
          category="Accessories" 
          description="Track your fitness and receive notifications."
          image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
        />
        
      </div>
    </section>
  );
}

export default ProductsSection;