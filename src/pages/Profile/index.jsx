import { useEffect, useRef, useState } from "react";

import styles from "./Profile.module.scss";

export default function Profile() {

    const [avatarUrl, setAvatarUrl] = useState(null);

    const fileInputRef = useRef(null);

    function handleFileChange(e) {
        const file = e.target.files?.[0];

        if (!file) return;

        setAvatarUrl(URL.createObjectURL(file));
    }

    // Thu hồi (revoke) blob URL cũ mỗi khi có URL mới được set, và khi
    // component unmount, để tránh rò rỉ bộ nhớ (memory leak).
    useEffect(() => {
        if (!avatarUrl) return;

        return () => URL.revokeObjectURL(avatarUrl);
    }, [avatarUrl]);

    return (
        <div className={styles.wrapper}>

            <div className={styles.card}>

                <h1>Trang cá nhân</h1>

                <div className={styles.avatarBox}>
                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt="Avatar preview"
                            className={styles.avatarImg}
                        />
                    ) : (
                        <div className={styles.avatarPlaceholder}>👤</div>
                    )}
                </div>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    hidden
                />

                <button
                    type="button"
                    className={styles.uploadBtn}
                    onClick={() => fileInputRef.current?.click()}
                >
                    Chọn ảnh đại diện
                </button>

                <p className={styles.hint}>
                    Hỗ trợ JPG, PNG. Ảnh sẽ hiển thị ngay khi chọn.
                </p>

            </div>

        </div>
    );
}
