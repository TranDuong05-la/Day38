import withLoading from "../../hoc/withLoading";

import styles from "./ProductList.module.scss";

// ProductList component - KHÔNG có logic xử lý loading
function ProductList() {
    const products = ["iPhone", "Samsung", "Xiaomi"];

    return (
        <div className={styles.wrapper}>
            <h3>Products</h3>
            {products.map((product) => (
                <div key={product}>{product}</div>
            ))}
        </div>
    );
}

export default withLoading(ProductList);
