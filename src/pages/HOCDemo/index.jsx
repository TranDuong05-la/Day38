import { useState } from "react";

import UserProfile from "../../components/UserProfile";
import ProductList from "../../components/ProductList";

import styles from "./HOCDemo.module.scss";

export default function HOCDemo() {

    const [userLoading, setUserLoading] = useState(false);

    const [productLoading, setProductLoading] = useState(false);

    return (
        <div className={styles.wrapper}>

            <h1>HOC Demo — withLoading</h1>

            <div className={styles.grid}>

                <div className={styles.column}>
                    <button onClick={() => setUserLoading((prev) => !prev)}>
                        Toggle User Loading
                    </button>
                    <UserProfile isLoading={userLoading} />
                </div>

                <div className={styles.column}>
                    <button
                        onClick={() => setProductLoading((prev) => !prev)}
                    >
                        Toggle Product Loading
                    </button>
                    <ProductList isLoading={productLoading} />
                </div>

            </div>

        </div>
    );
}
