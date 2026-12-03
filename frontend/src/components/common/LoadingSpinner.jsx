import { LoaderCircle } from 'lucide-react';

function LoadingSpinner({ message = 'Loading...' }) {
    return (
        <div className="loading-state" role="status">
            <LoaderCircle size={32} className="spinner" />

            <p>{message}</p>
        </div>
    );
}

export default LoadingSpinner;