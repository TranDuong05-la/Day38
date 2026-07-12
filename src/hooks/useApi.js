import { useCallback, useEffect, useState } from "react";

export default function useApi(url) {

    const [data, setData] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null);

    const refetch = useCallback(() => {

        setLoading(true);

        setError(null);

        fetch(url)
            .then((res) => {

                if (!res.ok) {
                    throw new Error(`HTTP ${res.status}`);
                }

                return res.json();

            })
            .then(setData)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));

    }, [url]);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { data, loading, error, refetch };
}
