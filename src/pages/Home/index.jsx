import { Link } from "react-router-dom";

import styles from "./Home.module.scss";

const DEMOS = [
    {
        to: "/modal-demo",
        icon: "🪟",
        title: "Modal Demo",
        desc: "Xem các tính năng của Modal component tự xây dựng",
    },
    {
        to: "/scroll-demo",
        icon: "⬆️",
        title: "Scroll Demo",
        desc: "Thử nút Go To Top với hiệu ứng scroll mượt mà",
    },
    {
        to: "/profile",
        icon: "🙍",
        title: "Trang cá nhân",
        desc: "Upload avatar và xem trước ảnh đại diện",
    },
];

export default function Home() {
    return (
        <div className={styles.wrapper}>

            <section className={styles.hero}>
                <h1>Học Lập Trình Để Đi Làm</h1>
                <p>
                    Nền tảng học lập trình trực tuyến hàng đầu Việt Nam.
                    Đây là bản clone giao diện F8 phục vụ mục đích luyện tập.
                </p>
            </section>

            <section className={styles.demos}>
                {DEMOS.map((demo) => (
                    <Link to={demo.to} className={styles.card} key={demo.to}>
                        <span className={styles.icon}>{demo.icon}</span>
                        <h3>{demo.title}</h3>
                        <p>{demo.desc}</p>
                    </Link>
                ))}
            </section>

        </div>
    );
}
