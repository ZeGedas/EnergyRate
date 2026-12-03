import { Search, Zap, Filter, X } from 'lucide-react';

function DrinkFilters({
    flavor,
    onFlavorChange,
    minCaffeine,
    onMinCaffeineChange,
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
            className="catalog-filters drink-filters"
            onSubmit={handleSubmit}
        >
            <div className="filter-input">

                <Search size={18} />

                <input
                    type="search"
                    value={flavor}
                    onChange={e =>
                        onFlavorChange(e.target.value)
                    }
                    placeholder="Filter by flavor"
                    aria-label="Filter by flavor"
                />

            </div>

            <div className="filter-input">

                <Zap size={18} />

                <input
                    type="number"
                    min="0"
                    step="any"
                    value={minCaffeine}
                    onChange={e =>
                        onMinCaffeineChange(e.target.value)
                    }
                    placeholder="Min. caffeine"
                    aria-label="Minimum caffeine in mg per 100 ml"
                    title="Minimum caffeine (mg/100 ml)"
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
                aria-label="Drinks per page"
            >
                <option value={6}>6 per page</option>
                <option value={12}>12 per page</option>
                <option value={24}>24 per page</option>
                <option value={48}>48 per page</option>
            </select>

        </form>
    );
}

export default DrinkFilters;