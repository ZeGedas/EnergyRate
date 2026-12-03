import { Filter, X, User } from 'lucide-react';

function ReviewFilters({
    rating,
    onRatingChange,
    userId,
    onUserIdChange,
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
            className="catalog-filters review-filters"
            onSubmit={handleSubmit}
        >
            <select
                className="page-size-select"
                value={rating}
                onChange={e => onRatingChange(e.target.value)}
                aria-label="Filter by rating"
            >
                <option value="">All ratings</option>
                <option value="5">5 stars</option>
                <option value="4">4 stars</option>
                <option value="3">3 stars</option>
                <option value="2">2 stars</option>
                <option value="1">1 star</option>
            </select>

            <div className="filter-input">

                <User size={18} />

                <input
                    type="number"
                    min="1"
                    step="1"
                    value={userId}
                    onChange={e => onUserIdChange(e.target.value)}
                    placeholder="Filter by user ID"
                    aria-label="Filter by user ID"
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
                aria-label="Reviews per page"
            >
                <option value={6}>6 per page</option>
                <option value={12}>12 per page</option>
                <option value={24}>24 per page</option>
                <option value={48}>48 per page</option>
            </select>

        </form>
    );
}

export default ReviewFilters;