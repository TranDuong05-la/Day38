import { useEffect, useState } from "react";

export default function DataFetcher({ url, children }) {

    const [data, setData] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null);

    useEffect(() => {

        // Đánh dấu "đã hủy" khi effect chạy lại (url đổi) hoặc unmount, để
        // tránh setState với kết quả của một request cũ, đã lỗi thời.
        let ignore = false;

        setLoading(true);

        setError(null);

        fetch(url)
            .then((res) => {

                if (!res.ok) {
                    throw new Error(`HTTP ${res.status}`);
                }

                return res.json();

            })
            .then((json) => {

                if (!ignore) setData(json);

            })
            .catch((err) => {

                if (!ignore) setError(err.message);

            })
            .finally(() => {

                if (!ignore) setLoading(false);

            });

        return () => {
            ignore = true;
        };

    }, [url]);

    return children({ data, loading, error });
}
