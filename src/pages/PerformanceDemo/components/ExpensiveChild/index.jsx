import { memo, useMemo } from "react";

import styles from "./ExpensiveChild.module.scss";

function ExpensiveChild({ items }) {

    console.log("ExpensiveChild render");

    const totalLength = items.reduce(
        (sum, item) => sum + item.name.length,
        0
    );

    // Tính toán nặng: tìm item có tên dài nhất.
    // Nhờ useMemo, phép tính này chỉ chạy lại khi "items" thay đổi,
    // không chạy lại mỗi khi component re-render vì count/name đổi.
    const expensiveCalculation = useMemo(() => {
        console.log("Calculating longest name...");

        let longest = "";

        items.forEach((item) => {
            // Thêm delay giả lập tính toán nặng
            for (let i = 0; i < 100000; i++) {}

            if (item.name.length > longest.length) {
                longest = item.name;
            }
        });

        return longest;
    }, [items]);

    return (
        <div className={styles.wrapper}>
            <h3>Items ({items.length})</h3>

            <ul className={styles.list}>
                {items.map((item) => (
                    <li key={item.id}>{item.name}</li>
                ))}
            </ul>

            <p className={styles.stat}>
                Tổng độ dài tên: <strong>{totalLength}</strong>
            </p>

            <p className={styles.stat}>
                Tên dài nhất: <strong>{expensiveCalculation || "—"}</strong>
            </p>
        </div>
    );
}

export default memo(ExpensiveChild);
