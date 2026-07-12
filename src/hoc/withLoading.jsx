import styles from "./withLoading.module.scss";

export default function withLoading(WrappedComponent) {
    return function WithLoading({ isLoading, ...props }) {

        if (isLoading) {
            return (
                <div className={styles.spinnerWrapper}>
                    <div className={styles.spinner} />
                    <p>Loading...</p>
                </div>
            );
        }

        return <WrappedComponent {...props} />;
    };
}
