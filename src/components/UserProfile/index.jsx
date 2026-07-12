import withLoading from "../../hoc/withLoading";

import styles from "./UserProfile.module.scss";

// UserProfile component - KHÔNG có logic xử lý loading
function UserProfile() {
    return (
        <div className={styles.wrapper}>
            <h3>User Profile</h3>
            <p>Name: John Doe</p>
            <p>Email: john@example.com</p>
        </div>
    );
}

export default withLoading(UserProfile);
