import { useRef, useState } from "react";

import Modal from "../../components/Modal";

import styles from "./ModalDemo.module.scss";

const INITIAL_MODALS = {
    basic: false,
    animation: false,
    noOverlayClose: false,
    noEscClose: false,
    customStyle: false,
    callbacks: false,
};

const DEMOS = [
    {
        key: "basic",
        title: "1. Basic Modal",
        desc: "Modal đơn giản với nút mở/đóng.",
    },
    {
        key: "animation",
        title: "2. Modal với Animation",
        desc: "closeTimeoutMS={500} để thấy rõ hiệu ứng đóng.",
    },
    {
        key: "noOverlayClose",
        title: "3. Không đóng khi click overlay",
        desc: "shouldCloseOnOverlayClick={false}",
    },
    {
        key: "noEscClose",
        title: "4. Không đóng khi nhấn Esc",
        desc: "shouldCloseOnEsc={false}",
    },
    {
        key: "customStyle",
        title: "5. Custom className",
        desc: "Override style với overlayClassName/className riêng.",
    },
    {
        key: "callbacks",
        title: "6. Modal với callbacks",
        desc: "Log lại onAfterOpen/onAfterClose bên dưới.",
    },
];

export default function ModalDemo() {

    const [openModals, setOpenModals] = useState(INITIAL_MODALS);

    const [logs, setLogs] = useState([]);

    const refModalRef = useRef(null);

    function openModal(key) {
        setOpenModals((prev) => ({ ...prev, [key]: true }));
    }

    function closeModal(key) {
        setOpenModals((prev) => ({ ...prev, [key]: false }));
    }

    function addLog(message) {
        setLogs((prev) => [
            `${new Date().toLocaleTimeString()} — ${message}`,
            ...prev,
        ].slice(0, 6));
    }

    return (
        <div className={styles.wrapper}>

            <div className={styles.intro}>
                <h1>🎉 Modal Component Demo</h1>
                <p>Demo đầy đủ các tính năng của Modal component tự xây dựng.</p>
            </div>

            <div className={styles.grid}>
                {DEMOS.map((demo) => (
                    <div className={styles.demoCard} key={demo.key}>
                        <h3>{demo.title}</h3>
                        <p>{demo.desc}</p>
                        <button onClick={() => openModal(demo.key)}>
                            Mở Modal
                        </button>
                    </div>
                ))}

                {/* 7. Điều khiển bằng ref (forwardRef + useImperativeHandle) */}
                <div className={styles.demoCard}>
                    <h3>7. Điều khiển bằng ref</h3>
                    <p>modalRef.current.open() / close() / toggle()</p>
                    <div className={styles.refButtons}>
                        <button onClick={() => refModalRef.current?.open()}>
                            Open
                        </button>
                        <button onClick={() => refModalRef.current?.close()}>
                            Close
                        </button>
                        <button onClick={() => refModalRef.current?.toggle()}>
                            Toggle
                        </button>
                    </div>
                </div>
            </div>

            {logs.length > 0 && (
                <div className={styles.logBox}>
                    <h4>Callback log</h4>
                    <ul>
                        {logs.map((log) => (
                            <li key={log}>{log}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* 1. Basic */}
            <Modal
                isOpen={openModals.basic}
                onRequestClose={() => closeModal("basic")}
            >
                <h2>Basic Modal</h2>
                <p>Modal đơn giản chỉ với isOpen và onRequestClose.</p>
                <div className={styles.actions}>
                    <button
                        className={styles.confirm}
                        onClick={() => closeModal("basic")}
                    >
                        Đóng
                    </button>
                </div>
            </Modal>

            {/* 2. Animation */}
            <Modal
                isOpen={openModals.animation}
                onRequestClose={() => closeModal("animation")}
                closeTimeoutMS={500}
            >
                <h2>Modal với Animation</h2>
                <p>
                    closeTimeoutMS={"{500}"} giúp modal có 500ms để chạy hiệu ứng
                    đóng trước khi unmount.
                </p>
                <div className={styles.actions}>
                    <button
                        className={styles.confirm}
                        onClick={() => closeModal("animation")}
                    >
                        Đóng (xem hiệu ứng)
                    </button>
                </div>
            </Modal>

            {/* 3. shouldCloseOnOverlayClick=false */}
            <Modal
                isOpen={openModals.noOverlayClose}
                onRequestClose={() => closeModal("noOverlayClose")}
                shouldCloseOnOverlayClick={false}
            >
                <h2>Không đóng khi click overlay</h2>
                <p>Click ra ngoài sẽ không đóng modal này, chỉ nút bên dưới mới đóng được.</p>
                <div className={styles.actions}>
                    <button
                        className={styles.confirm}
                        onClick={() => closeModal("noOverlayClose")}
                    >
                        Đóng
                    </button>
                </div>
            </Modal>

            {/* 4. shouldCloseOnEsc=false */}
            <Modal
                isOpen={openModals.noEscClose}
                onRequestClose={() => closeModal("noEscClose")}
                shouldCloseOnEsc={false}
            >
                <h2>Không đóng khi nhấn Esc</h2>
                <p>Phím Esc sẽ không có tác dụng với modal này.</p>
                <div className={styles.actions}>
                    <button
                        className={styles.confirm}
                        onClick={() => closeModal("noEscClose")}
                    >
                        Đóng
                    </button>
                </div>
            </Modal>

            {/* 5. Custom className */}
            <Modal
                isOpen={openModals.customStyle}
                onRequestClose={() => closeModal("customStyle")}
                overlayClassName={styles.customOverlay}
                className={styles.customModal}
            >
                <h2>Custom className</h2>
                <p>Modal này override giao diện tối bằng overlayClassName và className riêng.</p>
                <div className={styles.actions}>
                    <button
                        className={styles.customConfirm}
                        onClick={() => closeModal("customStyle")}
                    >
                        Đóng
                    </button>
                </div>
            </Modal>

            {/* 6. Callbacks */}
            <Modal
                isOpen={openModals.callbacks}
                onRequestClose={() => closeModal("callbacks")}
                onAfterOpen={() => addLog("onAfterOpen được gọi — modal đã mở")}
                onAfterClose={() => addLog("onAfterClose được gọi — modal đã đóng")}
            >
                <h2>Modal với callbacks</h2>
                <p>Mở/đóng modal này để xem log bên dưới danh sách demo.</p>
                <div className={styles.actions}>
                    <button
                        className={styles.confirm}
                        onClick={() => closeModal("callbacks")}
                    >
                        Đóng
                    </button>
                </div>
            </Modal>

            {/* 7. Điều khiển bằng ref */}
            <Modal
                ref={refModalRef}
                isOpen={false}
                onRequestClose={() => refModalRef.current?.close()}
            >
                <h2>Điều khiển bằng ref</h2>
                <p>
                    Modal này được mở/đóng qua modalRef.current.open(),
                    .close(), .toggle() thay vì qua state của component cha.
                </p>
                <div className={styles.actions}>
                    <button
                        className={styles.confirm}
                        onClick={() => refModalRef.current?.close()}
                    >
                        Đóng
                    </button>
                </div>
            </Modal>

        </div>
    );
}
