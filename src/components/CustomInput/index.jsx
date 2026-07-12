import { forwardRef, useImperativeHandle, useRef } from "react";

import styles from "./CustomInput.module.scss";

const CustomInput = forwardRef(function CustomInput(
    { label, placeholder, value, onChange },
    ref
) {

    const inputRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus: () => inputRef.current?.focus(),
        blur: () => inputRef.current?.blur(),
        getValue: () => inputRef.current?.value,
    }), []);

    return (
        <label className={styles.wrapper}>
            {label && <span className={styles.label}>{label}</span>}

            <input
                ref={inputRef}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
        </label>
    );
});

export default CustomInput;
