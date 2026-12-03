import { useState, useEffect } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

import useAuth from '../context/useAuth';

import * as brandsApi from '../api/brandsApi';
import { getApiError } from '../api/apiErrors';

import BrandCard from '../components/brands/BrandCard';
import BrandFilters from '../components/brands/BrandFilters';
import BrandFormModal from '../components/brands/BrandFormModal';

import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import Pagination from '../components/common/Pagination';
import ConfirmModal from '../components/common/ConfirmModal';

function BrandsPage() {
    const { isAdmin } = useAuth();

    // Catalog data
    const [brands, setBrands] = useState([]);
    const [totalItems, setTotalItems] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    // Pagination and filtering
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(6);
    const [country, setCountry] = useState('');
    const [appliedCountry, setAppliedCountry] = useState('');

    // Loading and errors
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [reloadKey, setReloadKey] = useState(0);

    // Modal state
    const [modal, setModal] = useState(null);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [saving, setSaving] = useState(false);
    const [modalError, setModalError] = useState('');


    // Load brands whenever filters or pagination change
    useEffect(() => {
        let cancelled = false;

        async function loadBrands() {
            setLoading(true);
            setError('');

            try {
                const data = await brandsApi.getBrands(
                    page,
                    pageSize,
                    appliedCountry
                );

                if (cancelled) return;

                if (page > Math.max(1, data.totalPages)) {
                    setPage(Math.max(1, data.totalPages));
                    return;
                }

                setBrands(data.items);
                setTotalItems(data.totalItems);
                setTotalPages(data.totalPages);

            } catch (err) {
                if (!cancelled) {
                    setError(
                        getApiError(err, 'Unable to load brands.')
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadBrands();

        return () => {
            cancelled = true;
        };

    }, [page, pageSize, appliedCountry, reloadKey]);


    // Filtering
    function applyFilters() {
        setPage(1);
        setAppliedCountry(country.trim());
    }

    function clearFilters() {
        setCountry('');
        setAppliedCountry('');
        setPage(1);
    }

    function changePageSize(size) {
        setPageSize(size);
        setPage(1);
    }

    function reloadBrands() {
        setReloadKey(previous => previous + 1);
    }


    // Modal management
    function openCreateModal() {
        setSelectedBrand(null);
        setModalError('');
        setModal('create');
    }

    function openEditModal(brand) {
        setSelectedBrand(brand);
        setModalError('');
        setModal('edit');
    }

    function openDeleteModal(brand) {
        setSelectedBrand(brand);
        setModalError('');
        setModal('delete');
    }

    function closeModal() {
        setModal(null);
        setSelectedBrand(null);
        setModalError('');
    }


    // POST and PUT
    async function handleSaveBrand(data) {
        setSaving(true);
        setModalError('');

        try {
            if (modal === 'edit') {
                await brandsApi.updateBrand(
                    selectedBrand.id,
                    data
                );

                toast.success('Brand updated successfully.');
            } else {
                await brandsApi.createBrand(data);

                toast.success('Brand created successfully.');
            }

            closeModal();
            reloadBrands();

        } catch (err) {
            setModalError(
                getApiError(err, 'Unable to save brand.')
            );
        } finally {
            setSaving(false);
        }
    }


    // DELETE
    async function handleDeleteBrand() {
        setSaving(true);
        setModalError('');

        try {
            await brandsApi.deleteBrand(selectedBrand.id);

            toast.success('Brand deleted successfully.');

            closeModal();
            reloadBrands();

        } catch (err) {
            setModalError(
                getApiError(err, 'Unable to delete brand.')
            );
        } finally {
            setSaving(false);
        }
    }


    return (
        <section className="catalog-page">
            <div className="container">

                <div className="catalog-heading">

                    <div>
                        <h1>Brands</h1>

                        <p>
                            Discover energy drink brands
                            from around the world.
                        </p>
                    </div>

                    {isAdmin && (
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={openCreateModal}
                        >
                            <Plus size={20} />
                            Add brand
                        </button>
                    )}

                </div>


                <BrandFilters
                    country={country}
                    onCountryChange={setCountry}
                    pageSize={pageSize}
                    onPageSizeChange={changePageSize}
                    onApply={applyFilters}
                    onClear={clearFilters}
                />


                {loading ? (

                    <LoadingSpinner message="Loading brands..." />

                ) : error ? (

                    <div className="catalog-error">

                        <div className="form-error" role="alert">
                            {error}
                        </div>

                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={reloadBrands}
                        >
                            <RefreshCw size={17} />
                            Try again
                        </button>

                    </div>

                ) : brands.length === 0 ? (

                    <EmptyState
                        title="No brands found"
                        message="Try changing your filters."
                    />

                ) : (

                    <>
                        <p className="catalog-results">
                            {totalItems}{' '}
                            {totalItems === 1 ? 'brand' : 'brands'} found
                        </p>

                        <div className="catalog-grid">

                            {brands.map(brand => (
                                <BrandCard
                                    key={brand.id}
                                    brand={brand}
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

            </div>


            {(modal === 'create' || modal === 'edit') && (
                <BrandFormModal
                    brand={selectedBrand}
                    onSubmit={handleSaveBrand}
                    onClose={closeModal}
                    loading={saving}
                    error={modalError}
                />
            )}


            {modal === 'delete' && (
                <ConfirmModal
                    title="Delete brand"
                    message={
                        `Are you sure you want to delete "${selectedBrand.name}"? ` +
                        'Associated drinks and reviews may also be deleted. ' +
                        'This action cannot be undone.'
                    }
                    onConfirm={handleDeleteBrand}
                    onClose={closeModal}
                    loading={saving}
                    error={modalError}
                />
            )}

        </section>
    );
}

export default BrandsPage;