import { Link } from 'react-router-dom';

import {
    User,
    Pencil,
    Trash2,
    ArrowRight
} from 'lucide-react';

import useAuth from '../../context/useAuth';
import StarRating from '../common/StarRating';

function ReviewCard({
    review,
    brandId,
    drinkId,
    onEdit,
    onDelete,
    showLink = true
}) {
    const { user, isMember, isAdmin } = useAuth();

    const isOwner = Number(user?.id) === review.userId;

    const canEdit = isMember && isOwner;
    const canDelete = isAdmin || (isMember && isOwner);

    const formattedDate = new Date(
        review.createdAt
    ).toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <article className="review-card">

            <div className="review-card-header">

                <div className="review-author">

                    <div className="review-avatar">
                        <User size={22} />
                    </div>

                    <div className="review-author-info">

                        <strong>
                            {isOwner
                                ? 'You'
                                : `User #${review.userId}`}
                        </strong>

                        <span>{formattedDate}</span>

                    </div>

                </div>

                <div className="review-header-actions">

                    <StarRating
                        value={review.rating}
                        readonly
                        size={18}
                    />

                    <div className="card-actions">

                        {canEdit && onEdit && (
                            <button
                                type="button"
                                className="icon-btn"
                                onClick={() => onEdit(review)}
                                title="Edit review"
                                aria-label="Edit review"
                            >
                                <Pencil size={17} />
                            </button>
                        )}

                        {canDelete && onDelete && (
                            <button
                                type="button"
                                className="icon-btn icon-btn-danger"
                                onClick={() => onDelete(review)}
                                title="Delete review"
                                aria-label="Delete review"
                            >
                                <Trash2 size={17} />
                            </button>
                        )}

                    </div>

                </div>

            </div>

            <p className="review-comment">
                {review.comment || 'No comment provided.'}
            </p>

            {showLink && (
                <div className="review-card-footer">

                    <Link
                        className="drink-link"
                        to={
                            `/brands/${brandId}/drinks/${drinkId}` +
                            `/reviews/${review.id}`
                        }
                    >
                        View review
                        <ArrowRight size={17} />
                    </Link>

                </div>
            )}

        </article>
    );
}

export default ReviewCard;