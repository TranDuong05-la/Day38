import { Link } from "react-router-dom";

import logo from "../../../../assets/images/f8-logo.png";
import styles from "./AppLogo.module.scss";

export default function AppLogo() {
    return (
        <Link to="/" className={styles.wrapper}>
            <img src={logo} alt="F8 logo" className={styles.logo} />
            <span className={styles.text}>
                Học Lập Trình Để Đi Làm
            </span>
        </Link>
    );
}
