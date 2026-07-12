import useApi from "../../hooks/useApi";
import useToggle from "../../hooks/useToggle";

import styles from "./CustomHooksDemo.module.scss";

export default function CustomHooksDemo() {

    const posts = useApi(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
    );

    const users = useApi(
        "https://jsonplaceholder.typicode.com/users?_limit=5"
    );

    const [postsVisible, togglePostsVisible] = useToggle(true);

    const [usersVisible, toggleUsersVisible] = useToggle(true);

    const [darkTheme, toggleDarkTheme] = useToggle(false);

    return (
        <div
            className={`${styles.wrapper} ${darkTheme ? styles.dark : ""}`}
        >

            <div className={styles.header}>
                <h1>Custom Hooks Demo</h1>
                <button onClick={toggleDarkTheme}>
                    {darkTheme ? "Light" : "Dark"} Theme
                </button>
            </div>

            <div className={styles.grid}>

                <section className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h3>Posts</h3>
                        <div className={styles.sectionButtons}>
                            <button onClick={posts.refetch}>
                                Refetch Posts
                            </button>
                            <button onClick={togglePostsVisible}>
                                {postsVisible ? "Hide" : "Show"} Posts
                            </button>
                        </div>
                    </div>

                    {postsVisible && (
                        <div className={styles.list}>
                            {posts.loading && <div>Loading...</div>}
                            {posts.error && <div>Error: {posts.error}</div>}
                            {posts.data?.map((post) => (
                                <div key={post.id}>{post.title}</div>
                            ))}
                        </div>
                    )}
                </section>

                <section className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h3>Users</h3>
                        <div className={styles.sectionButtons}>
                            <button onClick={users.refetch}>
                                Refetch Users
                            </button>
                            <button onClick={toggleUsersVisible}>
                                {usersVisible ? "Hide" : "Show"} Users
                            </button>
                        </div>
                    </div>

                    {usersVisible && (
                        <div className={styles.list}>
                            {users.loading && <div>Loading...</div>}
                            {users.error && <div>Error: {users.error}</div>}
                            {users.data?.map((user) => (
                                <div key={user.id}>
                                    {user.name} - {user.email}
                                </div>
                            ))}
                        </div>
                    )}
                </section>

            </div>

        </div>
    );
}
