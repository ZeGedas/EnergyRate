import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import EntityImage from '../components/common/EntityImage';

import {
    ArrowLeft,
    Plus,
    Pencil,
    RefreshCw
} from 'lucide-react';

import toast from 'react-hot-toast';

import useAuth from '../context/useAuth';

import * as brandsApi from '../api/brandsApi';
import * as drinksApi from '../api/drinksApi';
import * as reviewsApi from '../api/reviewsApi';

import { getApiError } from '../api/apiErrors';

import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import Pagination from '../components/common/Pagination';
import ConfirmModal from '../components/common/ConfirmModal';

import ReviewCard from '../components/reviews/ReviewCard';
import ReviewFilters from '../components/reviews/ReviewFilters';
import ReviewFormModal from '../components/reviews/ReviewFormModal';

function DrinkDetailsPage() {
    const { brandId, drinkId } = useParams();
    const { user, isMember } = useAuth();

    const currentUserId = user?.id;

    // Drink and brand information
    const [brand, setBrand] = useState(null);
    const [drink, setDrink] = useState(null);

    const [drinkLoading, setDrinkLoading] = useState(true);
    const [drinkError, setDrinkError] = useState('');

    // Reviews
    const [reviews, setReviews] = useState([]);
    const [totalItems, setTotalItems] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    // Current user's review
    const [ownReview, setOwnReview] = useState(null);
    const [ownReviewLoading, setOwnReviewLoading] = useState(true);
    const [ownReviewError, setOwnReviewError] = useState('');

    // Filters and pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(6);

    const [rating, setRating] = useState('');
    const [userId, setUserId] = useState('');

    const [appliedRating, setAppliedRating] = useState('');
    const [appliedUserId, setAppliedUserId] = useState('');

    // Loading and errors
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [reloadKey, setReloadKey] = useState(0);

    // Modal state
    const [modal, setModal] = useState(null);
    const [selectedReview, setSelectedReview] = useState(null);
    const [saving, setSaving] = useState(false);
    const [modalError, setModalError] = useState('');


    // Load brand and drink information
    useEffect(() => {
        let cancelled = false;

        async function loadDrink() {
            setDrinkLoading(true);
            setDrinkError('');

            try {
                const [brandData, drinkData] = await Promise.all([
                    brandsApi.getBrand(brandId),
                    drinksApi.getDrink(brandId, drinkId)
                ]);

                if (!cancelled) {
                    setBrand(brandData);
                    setDrink(drinkData);
                }

            } catch (err) {
                if (!cancelled) {
                    setDrinkError(
                        getApiError(err, 'Unable to load drink.')
                    );
                }
            } finally {
                if (!cancelled) {
                    setDrinkLoading(false);
                }
            }
        }

        loadDrink();

        return () => {
            cancelled = true;
        };

    }, [brandId, drinkId, reloadKey]);


    // Load reviews
    useEffect(() => {
        let cancelled = false;

        async function loadReviews() {
            setLoading(true);
            setError('');

            try {
                const data = await reviewsApi.getReviews(
                    brandId,
                    drinkId,
                    page,
                    pageSize,
                    appliedRating,
                    appliedUserId
                );

                if (cancelled) return;

                if (page > Math.max(1, data.totalPages)) {
                    setPage(Math.max(1, data.totalPages));
                    return;
                }

                setReviews(data.items);
                setTotalItems(data.totalItems);
                setTotalPages(data.totalPages);

            } catch (err) {
                if (!cancelled) {
                    setError(
                        getApiError(err, 'Unable to load reviews.')
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadReviews();

        return () => {
            cancelled = true;
        };

    }, [
        brandId,
        drinkId,
        page,
        pageSize,
        appliedRating,
        appliedUserId,
        reloadKey
    ]);


    // Check whether the member has already reviewed this drink
    useEffect(() => {
        let cancelled = false;

        async function loadOwnReview() {
            setOwnReviewLoading(true);
            setOwnReviewError('');
            setOwnReview(null);

            try {
                if (!isMember || currentUserId == null) {
                    return;
                }

                const data = await reviewsApi.getReviews(
                    brandId,
                    drinkId,
                    1,
                    1,
                    '',
                    currentUserId
                );

                if (!cancelled) {
                    setOwnReview(data.items[0] ?? null);
                }

            } catch (err) {
                if (!cancelled) {
                    setOwnReviewError(
                        getApiError(err, 'Unable to check your review.')
                    );
                }
            } finally {
                if (!cancelled) {
                    setOwnReviewLoading(false);
                }
            }
        }

        loadOwnReview();

        return () => {
            cancelled = true;
        };

    }, [
        brandId,
        drinkId,
        isMember,
        currentUserId,
        reloadKey
    ]);


    // Filters
    function applyFilters() {
        setPage(1);
        setAppliedRating(rating);
        setAppliedUserId(userId);
    }

    function clearFilters() {
        setRating('');
        setUserId('');
        setAppliedRating('');
        setAppliedUserId('');
        setPage(1);
    }

    function changePageSize(size) {
        setPageSize(size);
        setPage(1);
    }

    function reloadData() {
        setReloadKey(previous => previous + 1);
    }


    // Modal management
    function openCreateModal() {
        setSelectedReview(null);
        setModalError('');
        setModal('create');
    }

    function openEditModal(review) {
        setSelectedReview(review);
        setModalError('');
        setModal('edit');
    }

    function openDeleteModal(review) {
        setSelectedReview(review);
        setModalError('');
        setModal('delete');
    }

    function closeModal() {
        setModal(null);
        setSelectedReview(null);
        setModalError('');
    }


    // POST and PUT
    async function handleSaveReview(data) {
        setSaving(true);
        setModalError('');

        try {
            if (modal === 'edit') {
                await reviewsApi.updateReview(
                    brandId,
                    drinkId,
                    selectedReview.id,
                    data
                );

                toast.success('Review updated successfully.');

            } else {
                await reviewsApi.createReview(
                    brandId,
                    drinkId,
                    data
                );

                toast.success('Review posted successfully.');
            }

            closeModal();
            reloadData();

        } catch (err) {
            setModalError(
                getApiError(err, 'Unable to save review.')
            );
        } finally {
            setSaving(false);
        }
    }


    // DELETE
    async function handleDeleteReview() {
        setSaving(true);
        setModalError('');

        try {
            await reviewsApi.deleteReview(
                brandId,
                drinkId,
                selectedReview.id
            );

            toast.success('Review deleted successfully.');

            closeModal();
            reloadData();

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
                    to={`/brands/${brandId}`}
                    className="back-link"
                >
                    <ArrowLeft size={18} />
                    Back to {brand?.name || 'brand'}
                </Link>


                {drinkLoading ? (

                    <LoadingSpinner message="Loading drink..." />

                ) : drinkError ? (

                    <div className="catalog-error">

                        <div className="form-error" role="alert">
                            {drinkError}
                        </div>

                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={reloadData}
                        >
                            <RefreshCw size={17} />
                            Try again
                        </button>

                    </div>

                ) : drink && (

                    <>

                        {/* Drink information */}

                        <div className="drink-details-header">

                            <div className="drink-details-main">

                                <EntityImage
                                    src={drink.imageUrl}
                                    alt={drink.name}
                                    type="drink"
                                    className="drink-details-image"
                                    scale={drink.imageScale}
                                    offsetX={drink.imageOffsetX}
                                    offsetY={drink.imageOffsetY}
                                    background={drink.imageBackground}
                                />

                                <div className="brand-details-info">

                                    <span className="drink-brand-name">
                                        {brand.name}
                                    </span>

                                    <h1>{drink.name}</h1>

                                    <p>{drink.flavor}</p>

                                    <div className="drink-rating">

                                        <span className="average-star">
                                            ★
                                        </span>

                                        {drink.averageRating != null ? (
                                            <>
                                                <strong>
                                                    {drink.averageRating.toFixed(1)}
                                                </strong>

                                                <span>
                                                    ({drink.reviewCount} reviews)
                                                </span>
                                            </>
                                        ) : (
                                            <span>No reviews yet</span>
                                        )}

                                    </div>

                                </div>

                            </div>


                            <div className="drink-details-stats">

                                <div className="drink-stat">
                                    <span>Volume</span>
                                    <strong>{drink.volumeMl} ml</strong>
                                </div>

                                <div className="drink-stat">
                                    <span>Caffeine</span>
                                    <strong>
                                        {drink.caffeineMgPer100ml} mg/100 ml
                                    </strong>
                                </div>

                                <div className="drink-stat">
                                    <span>Price</span>
                                    <strong className="drink-price">
                                        €{Number(drink.price).toFixed(2)}
                                    </strong>
                                </div>

                            </div>

                        </div>


                        {/* Reviews heading */}

                        <div className="catalog-heading">

                            <div>
                                <h2 className="section-title">
                                    Reviews
                                </h2>

                                <p>
                                    See what others think about this drink.
                                </p>
                            </div>

                            {isMember &&
                                !ownReviewLoading &&
                                !ownReviewError && (

                                    ownReview ? (

                                        <button
                                            type="button"
                                            className="btn btn-outline"
                                            onClick={() =>
                                                openEditModal(ownReview)
                                            }
                                        >
                                            <Pencil size={18} />
                                            Edit your review
                                        </button>

                                    ) : (

                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={openCreateModal}
                                        >
                                            <Plus size={20} />
                                            Write review
                                        </button>

                                    )

                                )}

                        </div>

                        {isMember && ownReviewError && (
                            <div className="catalog-error">

                                <div className="form-error" role="alert">
                                    {ownReviewError}
                                </div>

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={reloadData}
                                >
                                    Try again
                                </button>

                            </div>
                        )}


                        {/* Filters */}

                        <ReviewFilters
                            rating={rating}
                            onRatingChange={setRating}
                            userId={userId}
                            onUserIdChange={setUserId}
                            pageSize={pageSize}
                            onPageSizeChange={changePageSize}
                            onApply={applyFilters}
                            onClear={clearFilters}
                        />


                        {/* Reviews list */}

                        {loading ? (

                            <LoadingSpinner
                                message="Loading reviews..."
                            />

                        ) : error ? (

                            <div className="catalog-error">

                                <div className="form-error" role="alert">
                                    {error}
                                </div>

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={reloadData}
                                >
                                    <RefreshCw size={17} />
                                    Try again
                                </button>

                            </div>

                        ) : reviews.length === 0 ? (

                            <EmptyState
                                title="No reviews found"
                                message={
                                    appliedRating || appliedUserId
                                        ? 'Try changing your filters.'
                                        : 'This drink has no reviews yet.'
                                }
                            />

                        ) : (

                            <>

                                <p className="catalog-results">
                                    {totalItems}{' '}
                                    {totalItems === 1
                                        ? 'review'
                                        : 'reviews'} found
                                </p>

                                <div className="reviews-list">

                                    {reviews.map(review => (
                                        <ReviewCard
                                            key={review.id}
                                            review={review}
                                            brandId={brandId}
                                            drinkId={drinkId}
                                            onEdit={openEditModal}
                                            onDelete={openDeleteModal}
                                        />
                                    ))}

                                </div>

                                <Pagination
                                    page={page}
                                    totalPages={totalPages}
                                    onPageChange={setPage}
                                />

                            </>

                        )}

                    </>

                )}

            </div>


            {(modal === 'create' || modal === 'edit') && (
                <ReviewFormModal
                    review={selectedReview}
                    onSubmit={handleSaveReview}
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
                    onConfirm={handleDeleteReview}
                    onClose={closeModal}
                    loading={saving}
                    error={modalError}
                />
            )}

        </section>
    );
}

export default DrinkDetailsPage;