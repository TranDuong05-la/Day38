import { memo } from "react";

import styles from "./CounterDisplay.module.scss";

function CounterDisplay({ count }) {

    console.log("CounterDisplay render");

    return (
        <div className={styles.wrapper}>
            <p className={styles.label}>Count</p>
            <p className={styles.count}>{count}</p>
        </div>
    );
}

export default memo(CounterDisplay);
