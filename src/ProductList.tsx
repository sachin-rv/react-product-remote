
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '@shop/shared-state';
import {
  Button,
  Card,
  Loader,
} from '@shop/shared-ui';

import '@shop/shared-ui/style.css';
import './ProductList.scss';

import type { Product } from './types';

const API_URL = 'https://dummyjson.com/products';

const ProductList = () => {
  const dispatch = useDispatch();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);
        console.log('Response:', response);
        if (!response.ok) {
          throw new Error('Unable to load products');
        }

        const data = await response.json();
        console.log('Response:', data);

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
    //addToCart(product);
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        description: product.description,
        price: product.price,
        rating: product.rating,
        thumbnail: product.thumbnail,
        quantity: 1,
      })
    );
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

export default ProductList;
