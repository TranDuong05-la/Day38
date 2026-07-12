import { useCallback, useState } from "react";

import CounterDisplay from "./components/CounterDisplay";
import ActionButtons from "./components/ActionButtons";
import ExpensiveChild from "./components/ExpensiveChild";

import styles from "./PerformanceDemo.module.scss";

const NAMES = ["An", "Bình", "Chi", "Dương", "Em"];

const INITIAL_ITEMS = [
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Cherry" },
];

export default function PerformanceDemo() {

    const [count, setCount] = useState(0);

    const [name, setName] = useState(NAMES[0]);

    const [items, setItems] = useState(INITIAL_ITEMS);

    // setCount(prev => prev + 1) không phụ thuộc "count", nên
    // handleIncrement không cần khai báo dependency nào, useCallback
    // luôn trả về cùng một reference hàm giữa các lần render.
    const handleIncrement = useCallback(() => {
        setCount((prevCount) => prevCount + 1);
    }, []);

    const handleReset = useCallback(() => {
        setCount(0);
    }, []);

    function handleChangeName() {
        setName((prevName) => {
            const nextIndex =
                (NAMES.indexOf(prevName) + 1) % NAMES.length;

            return NAMES[nextIndex];
        });
    }

    function handleAddItem() {
        setItems((prevItems) => [
            ...prevItems,
            {
                id: Date.now(),
                name: `Item ${prevItems.length + 1}`,
            },
        ]);
    }

    return (
        <div className={styles.wrapper}>

            <h1>Performance Demo</h1>

            <p className={styles.hint}>
                Xin chào, <strong>{name}</strong>. Mở console để xem
                component nào re-render sau mỗi lần bấm nút.
            </p>

            <div className={styles.buttons}>
                <button onClick={handleIncrement}>Increment Count</button>
                <button onClick={handleChangeName}>Change Name</button>
                <button onClick={handleAddItem}>Add Item</button>
            </div>

            <div className={styles.grid}>
                <CounterDisplay count={count} />
                <ActionButtons
                    onIncrement={handleIncrement}
                    onReset={handleReset}
                />
                <ExpensiveChild items={items} />
            </div>

        </div>
    );
}
