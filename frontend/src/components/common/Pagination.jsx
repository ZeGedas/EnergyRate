import {
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

function Pagination({ page, totalPages, onPageChange }) {
    if (totalPages <= 1) {
        return null;
    }

    return (
        <nav className="pagination" aria-label="Pagination">

            <button
                type="button"
                className="btn btn-outline"
                disabled={page <= 1}
                onClick={() => onPageChange(page - 1)}
                aria-label="Previous page"
            >
                <ChevronLeft size={18} />
                Previous
            </button>

            <span className="pagination-info">
                Page {page} of {totalPages}
            </span>

            <button
                type="button"
                className="btn btn-outline"
                disabled={page >= totalPages}
                onClick={() => onPageChange(page + 1)}
                aria-label="Next page"
            >
                Next
                <ChevronRight size={18} />
            </button>

        </nav>
    );
}

export default Pagination;