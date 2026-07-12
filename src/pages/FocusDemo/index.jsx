import { useRef, useState } from "react";

import CustomInput from "../../components/CustomInput";

import styles from "./FocusDemo.module.scss";

export default function FocusDemo() {

    const [value1, setValue1] = useState("");

    const [value2, setValue2] = useState("");

    const [lastValues, setLastValues] = useState(null);

    // Tăng mỗi khi component render, nhưng vì là ref nên việc đổi giá trị
    // này không tự kích hoạt re-render — nó chỉ "ăn theo" các lần re-render
    // do state khác (value1, value2, lastValues) gây ra.
    const renderCountRef = useRef(0);
    renderCountRef.current += 1;

    const input1Ref = useRef(null);

    const input2Ref = useRef(null);

    function handleClearBoth() {
        setValue1("");
        setValue2("");
    }

    function handleGetValues() {
        setLastValues({
            input1: input1Ref.current?.getValue(),
            input2: input2Ref.current?.getValue(),
        });
    }

    return (
        <div className={styles.wrapper}>

            <h1>Focus Demo</h1>

            <p className={styles.hint}>
                Số lần component render: <strong>{renderCountRef.current}</strong>
            </p>

            <div className={styles.inputs}>
                <CustomInput
                    ref={input1Ref}
                    label="Input 1"
                    placeholder="Nhập nội dung..."
                    value={value1}
                    onChange={(e) => setValue1(e.target.value)}
                />

                <CustomInput
                    ref={input2Ref}
                    label="Input 2"
                    placeholder="Nhập nội dung..."
                    value={value2}
                    onChange={(e) => setValue2(e.target.value)}
                />
            </div>

            <div className={styles.buttons}>
                <button onClick={() => input1Ref.current?.focus()}>
                    Focus Input 1
                </button>

                <button onClick={() => input2Ref.current?.focus()}>
                    Focus Input 2
                </button>

                <button onClick={handleClearBoth}>Clear Both</button>

                <button onClick={handleGetValues}>Get Values</button>
            </div>

            {lastValues && (
                <div className={styles.result}>
                    <p>
                        Input 1: <strong>{lastValues.input1 || "(trống)"}</strong>
                    </p>
                    <p>
                        Input 2: <strong>{lastValues.input2 || "(trống)"}</strong>
                    </p>
                </div>
            )}

        </div>
    );
}
