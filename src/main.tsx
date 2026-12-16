import React from 'react';
import ReactDOM from 'react-dom/client';

import ProductList from './ProductList';

import './ProductList.scss';

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <ProductList />
  </React.StrictMode>
);