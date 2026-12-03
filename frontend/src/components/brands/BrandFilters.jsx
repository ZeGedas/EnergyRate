import { Globe, Filter, X } from 'lucide-react';

function BrandFilters({
    country,
    onCountryChange,
    pageSize,
    onPageSizeChange,
    onApply,
    onClear
}) {
    function handleSubmit(event) {
        event.preventDefault();
        onApply();
    }

    return (
        <form
            className="catalog-filters"
            onSubmit={handleSubmit}
        >
            <div className="filter-input">
                <Globe size={18} />

                <input
                    type="search"
                    value={country}
                    onChange={e =>
                        onCountryChange(e.target.value)
                    }
                    placeholder="Filter by country"
                    aria-label="Filter by country"
                />
            </div>

            <button
                type="submit"
                className="btn btn-outline"
            >
                <Filter size={16} />
                Apply
            </button>

            <button
                type="button"
                className="btn btn-outline"
                onClick={onClear}
            >
                <X size={16} />
                Clear
            </button>

            <select
                className="page-size-select"
                value={pageSize}
                onChange={e =>
                    onPageSizeChange(Number(e.target.value))
                }
                aria-label="Brands per page"
            >
                <option value={6}>6 per page</option>
                <option value={12}>12 per page</option>
                <option value={24}>24 per page</option>
                <option value={48}>48 per page</option>
            </select>

        </form>
    );
}

export default BrandFilters;