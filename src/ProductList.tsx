
import { useEffect, useState } from 'react';

import {
  Button,
  Card,
  Loader,
} from '@shop/shared-ui';
import { Provider, useDispatch } from 'react-redux';

import '@shop/shared-ui/style.css';
import './ProductList.scss';

import type { Product } from './types';

import type { AppDispatch } from './store';
import { store } from './store';
import { addProductToCart } from './store/cart/cartActions';

import { saveCart, getCart } from './services/cartStorage';

const API_URL = 'https://dummyjson.com/products';

const ProductListContent = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const dispatch = useDispatch<AppDispatch>();


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Unable to load products');
        }

        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product: Product) => {
   const cart = getCart();

    const existingItem = cart.find(
      item => item.id === product.id
    );

    const updatedCart = existingItem
      ? cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      : [
          ...cart,
          {
            ...product,
            quantity: 1,
          },
        ];

    dispatch(addProductToCart({
      ...product,
      quantity: 1,
    }));

    saveCart(updatedCart);
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div className="product-error">{error}</div>;
  }

  return (
    <section className="product-page">

      <div className="product-page__heading">
        <h1>Our Products</h1>
        <p>Explore our latest collection</p>
      </div>

      <div className="product-grid">

        {products.map(product => (
          <Card
            key={product.id}
            className="product-card"
          >

            <div className="product-card__image">
              <img
                src={product.thumbnail}
                alt={product.title}
                loading="lazy"
              />
            </div>

            <div className="product-card__content">

              <h3>{product.title}</h3>

              <p className="product-card__description">
                {product.description}
              </p>

              <div className="product-card__rating">
                ⭐ {product.rating}
              </div>

              <div className="product-card__footer">

                <strong>
                  ${product.price.toFixed(2)}
                </strong>

                <Button
                  size="small"
                  variant="primary"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </Button>

              </div>

            </div>

          </Card>
        ))}

      </div>

    </section>
  );
};

const ProductList = () => (
  <Provider store={store}>
    <ProductListContent />
  </Provider>
);

export default ProductList;
