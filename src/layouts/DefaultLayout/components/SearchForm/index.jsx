import { useState, useEffect, useRef } from "react";

import styles from "./SearchForm.module.scss";

const COURSES = [
    {
        title: "JavaScript Cơ Bản",
        desc: "Nắm vững nền tảng JavaScript từ con số 0",
    },
    {
        title: "JavaScript Nâng Cao",
        desc: "Closure, Prototype, Async/Await chuyên sâu",
    },
    {
        title: "ReactJS - Xây Dựng Ứng Dụng Web",
        desc: "Học ReactJS qua các dự án thực tế",
    },
];

const ARTICLES = [
    {
        title: "Tìm hiểu về Closure trong JavaScript",
        desc: "Closure là gì? Ứng dụng của Closure",
    },
    {
        title: "Async/Await hoạt động như thế nào?",
        desc: "Giải thích cơ chế bất đồng bộ trong JS",
    },
    {
        title: "10 mẹo debug JavaScript hiệu quả",
        desc: "Các kỹ thuật debug giúp code nhanh hơn",
    },
];

const VIDEOS = [
    {
        title: "Học JavaScript trong 100 phút",
        desc: "Video tổng hợp kiến thức JavaScript cơ bản",
    },
    {
        title: "Xây dựng Todo App bằng JavaScript",
        desc: "Video thực hành dự án JavaScript thuần",
    },
];

export default function SearchForm() {

    const [isOpen, setIsOpen] =
        useState(false);

    const wrapperRef =
        useRef(null);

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

        <div
            ref={wrapperRef}
            className={styles.wrapper}
        >

            <input

                placeholder="Bạn muốn học gì?"

                onFocus={() =>
                    setIsOpen(true)
                }

            />

            {
                isOpen && (

                    <div className={styles.dropdown}>

                        <SearchGroup
                            icon="🎓"
                            title="KHÓA HỌC"
                            items={COURSES}
                        />

                        <SearchGroup
                            icon="📄"
                            title="BÀI VIẾT"
                            items={ARTICLES}
                        />

                        <SearchGroup
                            icon="🎬"
                            title="VIDEO"
                            items={VIDEOS}
                        />

                    </div>

                )
            }

        </div>

    );

}

function SearchGroup({ icon, title, items }) {
    return (
        <div className={styles.group}>

            <h4>{title}</h4>

            {items.map((item) => (
                <div className={styles.item} key={item.title}>
                    <span className={styles.itemIcon}>{icon}</span>
                    <div>
                        <p className={styles.itemTitle}>{item.title}</p>
                        <p className={styles.itemDesc}>{item.desc}</p>
                    </div>
                </div>
            ))}

            <button type="button">Xem thêm</button>

        </div>
    );
}
