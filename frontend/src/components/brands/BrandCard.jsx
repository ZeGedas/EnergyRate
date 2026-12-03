import { Link } from 'react-router-dom';

import EntityImage from '../common/EntityImage';

import {
    MapPin,
    ArrowRight,
    Pencil,
    Trash2
} from 'lucide-react';

function BrandCard({
    brand,
    isAdmin,
    onEdit,
    onDelete
}) {
    return (
        <article className="brand-card">

            <div className="brand-card-top">

                <EntityImage
                    src={brand.imageUrl}
                    alt={`${brand.name} logo`}
                    type="brand"
                    className="brand-card-image"
                    scale={brand.imageScale}
                    offsetX={brand.imageOffsetX}
                    offsetY={brand.imageOffsetY}
                    background={brand.imageBackground}
                />

                {isAdmin && (
                    <div className="card-actions">

                        <button
                            type="button"
                            className="icon-btn"
                            onClick={() => onEdit(brand)}
                            aria-label={`Edit ${brand.name}`}
                            title="Edit brand"
                        >
                            <Pencil size={17} />
                        </button>

                        <button
                            type="button"
                            className="icon-btn icon-btn-danger"
                            onClick={() => onDelete(brand)}
                            aria-label={`Delete ${brand.name}`}
                            title="Delete brand"
                        >
                            <Trash2 size={17} />
                        </button>

                    </div>
                )}

            </div>

            <h2>{brand.name}</h2>

            <div className="brand-country">
                <MapPin size={15} />
                <span>{brand.country}</span>
            </div>

            <p className="brand-description">
                {brand.description || 'No description available.'}
            </p>

            <Link
                to={`/brands/${brand.id}`}
                className="brand-link"
            >
                View brand
                <ArrowRight size={18} />
            </Link>

        </article>
    );
}

export default BrandCard;