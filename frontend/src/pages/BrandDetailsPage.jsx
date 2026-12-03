import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import EntityImage from '../components/common/EntityImage';

import {
    ArrowLeft,
    MapPin,
    Plus,
    RefreshCw
} from 'lucide-react';

import toast from 'react-hot-toast';

import useAuth from '../context/useAuth';

import * as brandsApi from '../api/brandsApi';
import * as drinksApi from '../api/drinksApi';

import { getApiError } from '../api/apiErrors';

import DrinkCard from '../components/drinks/DrinkCard';
import DrinkFilters from '../components/drinks/DrinkFilters';
import DrinkFormModal from '../components/drinks/DrinkFormModal';

import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import Pagination from '../components/common/Pagination';
import ConfirmModal from '../components/common/ConfirmModal';

function BrandDetailsPage() {
    const { brandId } = useParams();
    const { isAdmin } = useAuth();

    // Brand data
    const [brand, setBrand] = useState(null);
    const [brandLoading, setBrandLoading] = useState(true);
    const [brandError, setBrandError] = useState('');
    const [brandReloadKey, setBrandReloadKey] = useState(0);

    // Drinks data
    const [drinks, setDrinks] = useState([]);
    const [totalItems, setTotalItems] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    // Pagination and filters
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(6);

    const [flavor, setFlavor] = useState('');
    const [minCaffeine, setMinCaffeine] = useState('');

    const [appliedFlavor, setAppliedFlavor] = useState('');
    const [appliedMinCaffeine, setAppliedMinCaffeine] =
        useState('');

    // Loading and errors
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [reloadKey, setReloadKey] = useState(0);

    // Modal state
    const [modal, setModal] = useState(null);
    const [selectedDrink, setSelectedDrink] = useState(null);
    const [saving, setSaving] = useState(false);
    const [modalError, setModalError] = useState('');


    // Load brand information
    useEffect(() => {
        let cancelled = false;

        async function loadBrand() {
            setBrandLoading(true);
            setBrandError('');

            try {
                const data = await brandsApi.getBrand(brandId);

                if (!cancelled) {
                    setBrand(data);
                }
            } catch (err) {
                if (!cancelled) {
                    setBrandError(
                        getApiError(err, 'Unable to load brand.')
                    );
                }
            } finally {
                if (!cancelled) {
                    setBrandLoading(false);
                }
            }
        }

        loadBrand();

        return () => {
            cancelled = true;
        };

    }, [brandId, brandReloadKey]);


    // Load drinks
    useEffect(() => {
        let cancelled = false;

        async function loadDrinks() {
            setLoading(true);
            setError('');

            try {
                const data = await drinksApi.getDrinks(
                    brandId,
                    page,
                    pageSize,
                    appliedFlavor,
                    appliedMinCaffeine
                );

                if (cancelled) return;

                if (page > Math.max(1, data.totalPages)) {
                    setPage(Math.max(1, data.totalPages));
                    return;
                }

                setDrinks(data.items);
                setTotalItems(data.totalItems);
                setTotalPages(data.totalPages);

            } catch (err) {
                if (!cancelled) {
                    setError(
                        getApiError(err, 'Unable to load drinks.')
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadDrinks();

        return () => {
            cancelled = true;
        };

    }, [
        brandId,
        page,
        pageSize,
        appliedFlavor,
        appliedMinCaffeine,
        reloadKey
    ]);


    // Filters and pagination
    function applyFilters() {
        setPage(1);
        setAppliedFlavor(flavor.trim());
        setAppliedMinCaffeine(minCaffeine);
    }

    function clearFilters() {
        setFlavor('');
        setMinCaffeine('');
        setAppliedFlavor('');
        setAppliedMinCaffeine('');
        setPage(1);
    }

    function changePageSize(size) {
        setPageSize(size);
        setPage(1);
    }

    function reloadDrinks() {
        setReloadKey(previous => previous + 1);
    }


    // Modal management
    function openCreateModal() {
        setSelectedDrink(null);
        setModalError('');
        setModal('create');
    }

    function openEditModal(drink) {
        setSelectedDrink(drink);
        setModalError('');
        setModal('edit');
    }

    function openDeleteModal(drink) {
        setSelectedDrink(drink);
        setModalError('');
        setModal('delete');
    }

    function closeModal() {
        setModal(null);
        setSelectedDrink(null);
        setModalError('');
    }


    // POST and PUT
    async function handleSaveDrink(data) {
        setSaving(true);
        setModalError('');

        try {
            if (modal === 'edit') {
                await drinksApi.updateDrink(
                    brandId,
                    selectedDrink.id,
                    data
                );

                toast.success('Drink updated successfully.');
            } else {
                await drinksApi.createDrink(brandId, data);

                toast.success('Drink created successfully.');
            }

            closeModal();
            reloadDrinks();

        } catch (err) {
            setModalError(
                getApiError(err, 'Unable to save drink.')
            );
        } finally {
            setSaving(false);
        }
    }


    // DELETE
    async function handleDeleteDrink() {
        setSaving(true);
        setModalError('');

        try {
            await drinksApi.deleteDrink(
                brandId,
                selectedDrink.id
            );

            toast.success('Drink deleted successfully.');

            closeModal();
            reloadDrinks();

        } catch (err) {
            setModalError(
                getApiError(err, 'Unable to delete drink.')
            );
        } finally {
            setSaving(false);
        }
    }


    return (
        <section className="catalog-page">
            <div className="container">

                <Link
                    to="/brands"
                    className="back-link"
                >
                    <ArrowLeft size={18} />
                    Back to brands
                </Link>


                {brandLoading ? (

                    <LoadingSpinner message="Loading brand..." />

                ) : brandError ? (

                    <div className="catalog-error">

                        <div className="form-error" role="alert">
                            {brandError}
                        </div>

                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() =>
                                setBrandReloadKey(previous =>
                                    previous + 1
                                )
                            }
                        >
                            <RefreshCw size={17} />
                            Try again
                        </button>

                    </div>

                ) : brand && (

                    <>

                        {/* Brand information */}

                        <div className="brand-details-header">

                            <EntityImage
                                src={brand.imageUrl}
                                alt={`${brand.name} logo`}
                                type="brand"
                                className="brand-details-image"
                                scale={brand.imageScale}
                                offsetX={brand.imageOffsetX}
                                offsetY={brand.imageOffsetY}
                                background={brand.imageBackground}
                            />

                            <div className="brand-details-info">

                                <h1>{brand.name}</h1>

                                <div className="brand-country">
                                    <MapPin size={16} />
                                    {brand.country}
                                </div>

                                <p>
                                    {brand.description ||
                                        'No description available.'}
                                </p>

                            </div>

                        </div>


                        {/* Drinks heading */}

                        <div className="catalog-heading">

                            <div>
                                <h2 className="section-title">
                                    Drinks
                                </h2>

                                <p>
                                    Explore drinks by {brand.name}.
                                </p>
                            </div>

                            {isAdmin && (
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={openCreateModal}
                                >
                                    <Plus size={20} />
                                    Add drink
                                </button>
                            )}

                        </div>


                        {/* Filters */}

                        <DrinkFilters
                            flavor={flavor}
                            onFlavorChange={setFlavor}
                            minCaffeine={minCaffeine}
                            onMinCaffeineChange={setMinCaffeine}
                            pageSize={pageSize}
                            onPageSizeChange={changePageSize}
                            onApply={applyFilters}
                            onClear={clearFilters}
                        />


                        {/* Drinks catalog */}

                        {loading ? (

                            <LoadingSpinner
                                message="Loading drinks..."
                            />

                        ) : error ? (

                            <div className="catalog-error">

                                <div
                                    className="form-error"
                                    role="alert"
                                >
                                    {error}
                                </div>

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={reloadDrinks}
                                >
                                    <RefreshCw size={17} />
                                    Try again
                                </button>

                            </div>

                        ) : drinks.length === 0 ? (

                            <EmptyState
                                title="No drinks found"
                                message={
                                    appliedFlavor ||
                                        appliedMinCaffeine !== ''
                                        ? 'Try changing your filters.'
                                        : 'This brand has no drinks yet.'
                                }
                            />

                        ) : (

                            <>

                                <p className="catalog-results">
                                    {totalItems}{' '}
                                    {totalItems === 1
                                        ? 'drink'
                                        : 'drinks'} found
                                </p>

                                <div className="catalog-grid">

                                    {drinks.map(drink => (
                                        <DrinkCard
                                            key={drink.id}
                                            drink={drink}
                                            isAdmin={isAdmin}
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
                <DrinkFormModal
                    drink={selectedDrink}
                    onSubmit={handleSaveDrink}
                    onClose={closeModal}
                    loading={saving}
                    error={modalError}
                />
            )}


            {modal === 'delete' && (
                <ConfirmModal
                    title="Delete drink"
                    message={
                        `Are you sure you want to delete "${selectedDrink.name}"? ` +
                        'Associated reviews may also be deleted. ' +
                        'This action cannot be undone.'
                    }
                    onConfirm={handleDeleteDrink}
                    onClose={closeModal}
                    loading={saving}
                    error={modalError}
                />
            )}

        </section>
    );
}

export default BrandDetailsPage;