import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

function Modal({ title, children, onClose, busy = false }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog.showModal();

        return () => {
            dialog.close();
        };
    }, []);

    function handleCancel(event) {
        event.preventDefault();

        if (!busy) {
            onClose();
        }
    }

    function handleBackdropClick(event) {
        if (event.target === event.currentTarget && !busy) {
            onClose();
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="modal"
            onCancel={handleCancel}
            onClick={handleBackdropClick}
            aria-labelledby="modal-title"
        >
            <div className="modal-content">

                <div className="modal-header">

                    <h2 id="modal-title">{title}</h2>

                    <button
                        type="button"
                        className="icon-btn"
                        onClick={onClose}
                        disabled={busy}
                        aria-label="Close dialog"
                    >
                        <X size={22} />
                    </button>

                </div>

                {children}

            </div>
        </dialog>
    );
}

export default Modal;