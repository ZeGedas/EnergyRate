import { useState } from 'react';
import { Save, LoaderCircle } from 'lucide-react';

import Modal from '../common/Modal';
import StarRating from '../common/StarRating';

const ratingLabels = [
    'Select your rating',
    'Very poor',
    'Poor',
    'Average',
    'Good',
    'Excellent'
];

function ReviewFormModal({
    review,
    onSubmit,
    onClose,
    loading,
    error
}) {
    const [rating, setRating] = useState(
        review?.rating ?? 0
    );

    const [comment, setComment] = useState(
        review?.comment ?? ''
    );

    const isEditing = Boolean(review);

    function handleSubmit(event) {
        event.preventDefault();

        if (rating < 1 || rating > 5) return;

        onSubmit({
            rating,
            comment: comment.trim() || null
        });
    }

    return (
        <Modal
            title={isEditing ? 'Edit review' : 'Write review'}
            onClose={onClose}
            busy={loading}
        >
            <form
                className="modal-form"
                onSubmit={handleSubmit}
            >
                {error && (
                    <div className="form-error" role="alert">
                        {error}
                    </div>
                )}

                <div className="form-group">

                    <label>Your rating *</label>

                    <div className="rating-selector">

                        <StarRating
                            value={rating}
                            onChange={setRating}
                            size={36}
                            disabled={loading}
                        />

                        <span className="rating-label">
                            {ratingLabels[rating]}
                        </span>

                    </div>

                </div>

                <div className="form-group">

                    <label htmlFor="reviewComment">
                        Comment (optional)
                    </label>

                    <textarea
                        id="reviewComment"
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                        placeholder="Share your experience with this drink..."
                        rows={5}
                        disabled={loading}
                    />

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
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading || rating === 0}
                    >
                        {loading ? (
                            <>
                                <LoaderCircle
                                    size={18}
                                    className="spinner"
                                />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save size={18} />
                                {isEditing
                                    ? 'Save changes'
                                    : 'Post review'}
                            </>
                        )}
                    </button>

                </div>

            </form>
        </Modal>
    );
}

export default ReviewFormModal;