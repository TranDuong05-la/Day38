import { useEffect, useState } from "react";
import styles from "./GoToTop.module.scss";

export default function GoToTop() {

    const [show, setShow] =
        useState(false);

    useEffect(() => {

        function handleScroll() {

            setShow(
                window.scrollY >= 300
            );

        }

        window.addEventListener(
            "scroll",
            handleScroll
        );

        // Gỡ bỏ event listener khi rời trang, tránh bị gọi setState
        // trên một component đã không còn tồn tại nữa (memory leak).
        return () =>

            window.removeEventListener(
                "scroll",
                handleScroll
            );

    }, []);

    function handleClick() {

        window.scrollTo({

            top: 0,

            behavior: "smooth",

        });

    }

    return (

        <button

            className={`
                ${styles.button}
                ${show
                    ? styles.show
                    : styles.hide}
            `}

            onClick={handleClick}

        >

            ⬆

        </button>

    );

}