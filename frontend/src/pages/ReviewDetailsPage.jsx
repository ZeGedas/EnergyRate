import { useState, useEffect } from 'react';
import {
    Link,
    useParams,
    useNavigate
} from 'react-router-dom';

import { ArrowLeft, RefreshCw } from 'lucide-react';

import toast from 'react-hot-toast';

import * as reviewsApi from '../api/reviewsApi';
import { getApiError } from '../api/apiErrors';

import LoadingSpinner from '../components/common/LoadingSpinner';
import ConfirmModal from '../components/common/ConfirmModal';

import ReviewCard from '../components/reviews/ReviewCard';
import ReviewFormModal from '../components/reviews/ReviewFormModal';

function ReviewDetailsPage() {
    const { brandId, drinkId, reviewId } = useParams();
    const navigate = useNavigate();

    const drinkPath = `/brands/${brandId}/drinks/${drinkId}`;

    const [review, setReview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [reloadKey, setReloadKey] = useState(0);

    const [modal, setModal] = useState(null);
    const [saving, setSaving] = useState(false);
    const [modalError, setModalError] = useState('');


    useEffect(() => {
        let cancelled = false;

        async function loadReview() {
            setLoading(true);
            setError('');

            try {
                const data = await reviewsApi.getReview(
                    brandId,
                    drinkId,
                    reviewId
                );

                if (!cancelled) {
                    setReview(data);
                }

            } catch (err) {
                if (!cancelled) {
                    setError(
                        getApiError(err, 'Unable to load review.')
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadReview();

        return () => {
            cancelled = true;
        };

    }, [brandId, drinkId, reviewId, reloadKey]);


    function openModal(type) {
        setModalError('');
        setModal(type);
    }

    function closeModal() {
        setModal(null);
        setModalError('');
    }


    async function handleUpdate(data) {
        setSaving(true);
        setModalError('');

        try {
            await reviewsApi.updateReview(
                brandId,
                drinkId,
                reviewId,
                data
            );

            toast.success('Review updated successfully.');

            closeModal();
            setReloadKey(previous => previous + 1);

        } catch (err) {
            setModalError(
                getApiError(err, 'Unable to update review.')
            );
        } finally {
            setSaving(false);
        }
    }


    async function handleDelete() {
        setSaving(true);
        setModalError('');

        try {
            await reviewsApi.deleteReview(
                brandId,
                drinkId,
                reviewId
            );

            toast.success('Review deleted successfully.');

            navigate(drinkPath, { replace: true });

        } catch (err) {
            setModalError(
                getApiError(err, 'Unable to delete review.')
            );
        } finally {
            setSaving(false);
        }
    }


    return (
        <section className="catalog-page">
            <div className="container">

                <Link
                    to={drinkPath}
                    className="back-link"
                >
                    <ArrowLeft size={18} />
                    Back to drink
                </Link>

                <div className="review-details-container">

                    <div className="catalog-heading">
                        <div>
                            <h1>Review details</h1>
                            <p>Review #{reviewId}</p>
                        </div>
                    </div>

                    {loading ? (

                        <LoadingSpinner message="Loading review..." />

                    ) : error ? (

                        <div className="catalog-error">

                            <div className="form-error" role="alert">
                                {error}
                            </div>

                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={() =>
                                    setReloadKey(previous => previous + 1)
                                }
                            >
                                <RefreshCw size={17} />
                                Try again
                            </button>

                        </div>

                    ) : review && (

                        <ReviewCard
                            review={review}
                            brandId={brandId}
                            drinkId={drinkId}
                            onEdit={() => openModal('edit')}
                            onDelete={() => openModal('delete')}
                            showLink={false}
                        />

                    )}

                </div>

            </div>


            {modal === 'edit' && (
                <ReviewFormModal
                    review={review}
                    onSubmit={handleUpdate}
                    onClose={closeModal}
                    loading={saving}
                    error={modalError}
                />
            )}


            {modal === 'delete' && (
                <ConfirmModal
                    title="Delete review"
                    message={
                        'Are you sure you want to delete this review? ' +
                        'This action cannot be undone.'
                    }
                    onConfirm={handleDelete}
                    onClose={closeModal}
                    loading={saving}
                    error={modalError}
                />
            )}

        </section>
    );
}

export default ReviewDetailsPage;