
import { useEffect } from 'react';

import {
  Button,
  Card,
  Loader,
} from '@shop/shared-ui';

import '@shop/shared-ui/style.css';
import './ProductList.scss';

import {
  useAppDispatch,
  useAppSelector
} from "./store/hooks";
import { getProducts } from "./store/productSlice";
import { addCartItem } from "./shared/cart-storage";

const ProductList = () => {
  const dispatch = useAppDispatch();

  // Read Redux state
  const { products, loading, error } =
    useAppSelector((state) => state.products);

  // Fetch products when component loads
  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);
  const handleAddToCart = (product: typeof products[number]) => {
    addCartItem({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: 1
    });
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
