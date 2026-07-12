import { useState, useEffect, useRef } from "react";

import styles from "./MyCourses.module.scss";

const MY_COURSES = [
    { title: "JavaScript Cơ Bản", progress: 80 },
    { title: "ReactJS - Xây Dựng Ứng Dụng Web", progress: 45 },
    { title: "Git và GitHub", progress: 100 },
];

export default function MyCourses() {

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
                Khóa học của tôi
            </button>

            {isOpen && (
                <div className={styles.dropdown}>

                    {MY_COURSES.map((course) => (
                        <div className={styles.item} key={course.title}>
                            <p className={styles.title}>{course.title}</p>
                            <div className={styles.progressBar}>
                                <div
                                    className={styles.progressFill}
                                    style={{ width: `${course.progress}%` }}
                                />
                            </div>
                            <span className={styles.percent}>
                                {course.progress}%
                            </span>
                        </div>
                    ))}

                    <button type="button" className={styles.viewAll}>
                        Xem tất cả khóa học
                    </button>

                </div>
            )}

        </div>
    );
}
