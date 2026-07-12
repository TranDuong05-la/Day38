import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import styles from "./UserMenu.module.scss";

const USER_NAME = "Kiều Dương";

const MENU_ITEMS = [
    { icon: "👤", label: "Trang cá nhân", to: "/profile" },
    { icon: "⚙️", label: "Cài đặt", to: "#" },
    { icon: "🚪", label: "Đăng xuất", to: "#" },
];

export default function UserMenu() {

    const [isOpen, setIsOpen] = useState(false);

    const wrapperRef = useRef(null);

    useEffect(() => {

        function handleClickOutside(e) {

            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(e.target)
            ) {

                setIsOpen(false);

            }

        }

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () =>

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

    }, []);

    return (
        <div ref={wrapperRef} className={styles.wrapper}>

            <button
                type="button"
                className={styles.trigger}
                onClick={() => setIsOpen((prev) => !prev)}
            >
                <span className={styles.avatar}>
                    {USER_NAME.charAt(0)}
                </span>
                <span className={styles.name}>{USER_NAME}</span>
            </button>

            {isOpen && (
                <div className={styles.dropdown}>
                    {MENU_ITEMS.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            className={styles.item}
                            onClick={() => setIsOpen(false)}
                        >
                            <span>{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}

        </div>
    );
}
