import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from '../redux/CartSlice';
import Navbar from './Navbar';

const plantsData = {
  'Air Purifying Plants': [
    {
      id: 1,
      name: 'Snake Plant',
      price: 15,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400)',
    },
    {
      id: 2,
      name: 'Spider Plant',
      price: 12,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400)',
    },
    {
      id: 3,
      name: 'Peace Lily',
      price: 18,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1593691509543-c55fb32e7355?w=400)',
    },
    {
      id: 4,
      name: 'Boston Fern',
      price: 14,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400)',
    },
    {
      id: 5,
      name: 'Rubber Plant',
      price: 20,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400)',
    },
    {
      id: 6,
      name: 'Dracaena',
      price: 16,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1463320898484-cdee8141c787?w=400)',
    },
  ],
  'Aromatic Fragrant Plants': [
    {
      id: 7,
      name: 'Lavender',
      price: 20,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=400)',
    },
    {
      id: 8,
      name: 'Jasmine',
      price: 22,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400)',
    },
    {
      id: 9,
      name: 'Rosemary',
      price: 14,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1515586838455-8f8f940d6853?w=400)',
    },
    {
      id: 10,
      name: 'Mint',
      price: 10,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400)',
    },
    {
      id: 11,
      name: 'Lemon Balm',
      price: 12,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=400)',
    },
    {
      id: 12,
      name: 'Scented Geranium',
      price: 16,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400)',
    },
  ],
  'Low Maintenance Plants': [
    {
      id: 13,
      name: 'Pothos',
      price: 10,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400)',
    },
    {
      id: 14,
      name: 'Succulent Variety',
      price: 8,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400)',
    },
    {
      id: 15,
      name: 'ZZ Plant',
      price: 25,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=400)',
    },
    {
      id: 16,
      name: 'Aloe Vera',
      price: 12,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400)',
    },
    {
      id: 17,
      name: 'Cactus Collection',
      price: 15,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400)',
    },
    {
      id: 18,
      name: 'Jade Plant',
      price: 14,
      image: '[images.unsplash.com](https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400)',
    },
  ],
};

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (productId) => {
    return cartItems.some((item) => item.id === productId);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-list-page">
      <Navbar />
      <div className="product-list-header">
        <h1>Our Plants Collection</h1>
        <p>Discover the perfect green companion for your space</p>
      </div>

      {Object.entries(plantsData).map(([category, plants]) => (
        <div key={category} className="category-section">
          <h2>{category}</h2>
          <div className="products-grid">
            {plants.map((plant) => (
              <div key={plant.id} className="product-card">
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="product-image"
                />
                <div className="product-info">
                  <h3>{plant.name}</h3>
                  <p className="product-price">${plant.price}</p>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.id)}
                  >
                    {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
