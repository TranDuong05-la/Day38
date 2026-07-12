import {
    forwardRef,
    useEffect,
    useImperativeHandle,
    useRef,
    useState,
} from "react";

import clsx from "clsx";
import styles from "./Modal.module.scss";

const Modal = forwardRef(function Modal({
    isOpen,

    children,

    onAfterOpen,

    onAfterClose,

    onRequestClose,

    closeTimeoutMS = 300,

    overlayClassName = "",

    className = "",

    bodyOpenClassName = "modal-open",

    htmlOpenClassName = "modal-open",

    shouldCloseOnOverlayClick = true,

    shouldCloseOnEsc = true,
}, ref) {

    // "openState" là trạng thái mở/đóng thực sự điều khiển modal. Nó được
    // đồng bộ từ prop "isOpen" (cách dùng cũ, controlled từ component cha),
    // nhưng cũng có thể bị thay đổi trực tiếp bởi các method open()/close()/
    // toggle() lấy qua ref — nhờ vậy Modal vừa dùng được theo kiểu cũ, vừa
    // điều khiển được bằng ref.
    const [openState, setOpenState] = useState(isOpen);

    useEffect(() => {
        setOpenState(isOpen);
    }, [isOpen]);

    useImperativeHandle(ref, () => ({
        open: () => setOpenState(true),
        close: () => setOpenState(false),
        toggle: () => setOpenState((prev) => !prev),
    }), []);

    // "visible" giữ cho modal còn hiển thị trong lúc đóng, đến khi hết
    // closeTimeoutMS mới ẩn hẳn. Nếu chỉ dùng openState để quyết định render
    // thì modal sẽ biến mất ngay lập tức, không kịp chạy animation đóng.
    const [visible, setVisible] =
        useState(openState);

    // "closing" chỉ để bật class CSS hiệu ứng đóng trong lúc "visible"
    // vẫn còn true, giúp modal mờ dần/thu nhỏ lại thay vì mất luôn.
    const [closing, setClosing] =
        useState(false);

    const modalRef = useRef(null);

    // mở modal

    useEffect(() => {

        if (!openState) return;

        setVisible(true);

        document.body.classList.add(
            bodyOpenClassName
        );

        document.documentElement.classList.add(
            htmlOpenClassName
        );

        // Đợi 20ms để modal kịp render lên DOM và animation mở bắt đầu
        // chạy, rồi mới focus vào modal và gọi onAfterOpen. Nếu gọi ngay
        // lập tức lúc mount thì trình duyệt chưa kịp vẽ (render) gì cả.
        const timer =
            setTimeout(() => {

                modalRef.current?.focus();

                onAfterOpen?.();

            }, 20);

        return () =>
            clearTimeout(timer);

        // Chỉ phụ thuộc openState: effect này chỉ cần chạy lại mỗi khi
        // modal mở/đóng, không cần chạy lại mỗi khi component cha
        // truyền xuống một hàm callback mới (onAfterOpen, ...).
    }, [openState]);

    // đóng modal

    useEffect(() => {

        if (openState || !visible) return;

        setClosing(true);

        // Giữ "visible" = true trong khoảng closeTimeoutMS để animation
        // đóng có đủ thời gian chạy xong, rồi mới thực sự gỡ modal khỏi DOM.
        const timer =
            setTimeout(() => {

                setVisible(false);

                setClosing(false);

                document.body.classList.remove(
                    bodyOpenClassName
                );

                document.documentElement.classList.remove(
                    htmlOpenClassName
                );

                onAfterClose?.();

            }, closeTimeoutMS);

        return () =>
            clearTimeout(timer);

    }, [openState]);

    // esc

    useEffect(() => {

        // Vẫn lắng nghe cả lúc đang đóng (visible vẫn true lúc này), để
        // nhấn Esc trong lúc animation đóng đang chạy vẫn gọi được onRequestClose.
        if (!visible) return;

        function handleKeyDown(e) {

            if (
                e.key === "Escape" &&
                shouldCloseOnEsc
            ) {

                onRequestClose?.();

            }

        }

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () =>

            window.removeEventListener(
                "keydown",
                handleKeyDown
            );

    }, [
        visible,
        shouldCloseOnEsc,
        onRequestClose,
    ]);

    // cleanup

    // Phòng trường hợp modal bị unmount đột ngột khi đang mở (ví dụ
    // người dùng chuyển trang) — lúc đó effect "đóng modal" ở trên
    // không kịp chạy, nên phải dọn class body/html ở đây để tránh
    // bị kẹt class "modal-open" mãi mãi.
    useEffect(() => {

        return () => {

            document.body.classList.remove(
                bodyOpenClassName
            );

            document.documentElement.classList.remove(
                htmlOpenClassName
            );

        };

    }, []);

    if (!visible) {

        return null;

    }

    return (

        <div

            className={clsx(

                styles.overlay,

                overlayClassName,

                closing &&
                    styles.overlayClosing

            )}

            onClick={() => {

                if (
                    shouldCloseOnOverlayClick
                ) {

                    onRequestClose?.();

                }

            }}

        >

            <div

                ref={modalRef}

                tabIndex={-1}

                className={clsx(

                    styles.modal,

                    className,

                    closing &&
                        styles.modalClosing

                )}

                onClick={(e) =>
                    e.stopPropagation()
                }

            >

                {children}

            </div>

        </div>

    );

});

export default Modal;
