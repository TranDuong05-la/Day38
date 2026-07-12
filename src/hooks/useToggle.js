import { useCallback, useState } from "react";

export default function useToggle(initialValue) {

    const [value, setValue] = useState(initialValue);

    const toggle = useCallback(() => {
        setValue((prev) => !prev);
    }, []);

    return [value, toggle, setValue];
}
