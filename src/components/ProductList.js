import React from 'react';
import ProductCard from './ProductCard';

const products = [
  { id: 1, name: 'T-Shirt', price: 20, image:  'https' },
  { id: 2, name: 'Hoodie', price: 45, image: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Jeans', price: 60, image: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Sneakers', price: 80, image: 'https://via.placeholder.com/150' },
  { id: 5, name: 'T-Shirt', price: 20, image:  'https' },
  { id: 6, name: 'Hoodie', price: 45, image: 'https://via.placeholder.com/150' },
  { id: 7, name: 'Jeans', price: 60, image: 'https://via.placeholder.com/150' },
  { id: 8, name: 'Sneakers', price: 80, image: 'https://via.placeholder'},
];
function ProductList({ addToCart }) {
  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          addToCart={addToCart} 
        />
      ))}
    </div>
  );
}

export default ProductList;
