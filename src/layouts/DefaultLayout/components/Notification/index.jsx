import { useState, useEffect, useRef } from "react";

import styles from "./Notification.module.scss";

const NOTIFICATIONS = [
    {
        title: "Bạn đã hoàn thành bài học Closure",
        time: "5 phút trước",
        unread: true,
    },
    {
        title: "F8 vừa ra mắt khóa học ReactJS mới",
        time: "2 giờ trước",
        unread: true,
    },
    {
        title: "Nhắc nhở: Tiếp tục học JavaScript Nâng Cao",
        time: "1 ngày trước",
        unread: false,
    },
];

export default function Notification() {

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

    const unreadCount = NOTIFICATIONS.filter((item) => item.unread).length;

    return (
        <div ref={wrapperRef} className={styles.wrapper}>

            <button
                type="button"
                className={styles.trigger}
                onClick={() => setIsOpen((prev) => !prev)}
            >
                🔔
                {unreadCount > 0 && (
                    <span className={styles.badge}>{unreadCount}</span>
                )}
            </button>

            {isOpen && (
                <div className={styles.dropdown}>

                    <h4>Thông báo</h4>

                    {NOTIFICATIONS.map((item) => (
                        <div
                            key={item.title}
                            className={`${styles.item} ${item.unread ? styles.unread : ""}`}
                        >
                            <p className={styles.title}>{item.title}</p>
                            <span className={styles.time}>{item.time}</span>
                        </div>
                    ))}

                    <button type="button" className={styles.viewAll}>
                        Xem tất cả thông báo
                    </button>

                </div>
            )}

        </div>
    );
}
