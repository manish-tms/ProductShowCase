import './App.css';
import ProductCard from './components/ProductCard/ProductCard';
import { products } from './Data/Products';

function App() {



  return (
    <div className="App">
      <header>
        <h1>Product Showcase</h1>
        <p>Discover our latest products and special offers!</p>
      </header>

      <main className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </main>
    </div>
  );
}

export default App;