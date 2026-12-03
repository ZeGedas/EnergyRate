import { PackageOpen } from 'lucide-react';

function EmptyState({
    title = 'No results found',
    message = 'There is nothing to display.'
}) {
    return (
        <div className="empty-state">
            <PackageOpen size={48} />

            <h3>{title}</h3>
            <p>{message}</p>
        </div>
    );
}

export default EmptyState;