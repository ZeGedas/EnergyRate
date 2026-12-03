import {
    TriangleAlert,
    Trash2,
    LoaderCircle
} from 'lucide-react';

import Modal from './Modal';

function ConfirmModal({
    title,
    message,
    onConfirm,
    onClose,
    loading,
    error
}) {
    return (
        <Modal
            title={title}
            onClose={onClose}
            busy={loading}
        >
            <div className="confirm-content">

                <div className="confirm-icon">
                    <TriangleAlert size={32} />
                </div>

                <p>{message}</p>

                {error && (
                    <div className="form-error" role="alert">
                        {error}
                    </div>
                )}

            </div>

            <div className="modal-actions">

                <button
                    type="button"
                    className="btn btn-outline"
                    onClick={onClose}
                    disabled={loading}
                >
                    Cancel
                </button>

                <button
                    type="button"
                    className="btn btn-danger"
                    onClick={onConfirm}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <LoaderCircle
                                size={18}
                                className="spinner"
                            />
                            Deleting...
                        </>
                    ) : (
                        <>
                            <Trash2 size={18} />
                            Delete
                        </>
                    )}
                </button>

            </div>
        </Modal>
    );
}

export default ConfirmModal;