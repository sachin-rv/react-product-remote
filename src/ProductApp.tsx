import { Provider } from "react-redux";

import { store } from "./store/store";
import ProductList from "./ProductList";

const ProductApp = () => {
    return (
        <Provider store={store}>
            <ProductList />
        </Provider>
    );
};

export default ProductApp;