import { Link } from 'react-router-dom';

import EntityImage from '../common/EntityImage';

import {
    Star,
    Pencil,
    Trash2,
    ArrowRight
} from 'lucide-react';

function DrinkCard({
    drink,
    isAdmin,
    onEdit,
    onDelete
}) {
    return (
        <article className="brand-card drink-card">

            <div className="brand-card-top">

                <EntityImage
                    src={drink.imageUrl}
                    alt={drink.name}
                    type="drink"
                    className="drink-card-image"
                    scale={drink.imageScale}
                    offsetX={drink.imageOffsetX}
                    offsetY={drink.imageOffsetY}
                    background={drink.imageBackground}
                />

                {isAdmin && (
                    <div className="card-actions">

                        <button
                            type="button"
                            className="icon-btn"
                            onClick={() => onEdit(drink)}
                            aria-label={`Edit ${drink.name}`}
                            title="Edit drink"
                        >
                            <Pencil size={17} />
                        </button>

                        <button
                            type="button"
                            className="icon-btn icon-btn-danger"
                            onClick={() => onDelete(drink)}
                            aria-label={`Delete ${drink.name}`}
                            title="Delete drink"
                        >
                            <Trash2 size={17} />
                        </button>

                    </div>
                )}

            </div>

            <h2>{drink.name}</h2>

            <p className="drink-flavor">
                {drink.flavor}
            </p>

            <div className="drink-rating">

                <Star
                    size={17}
                    fill={drink.averageRating != null
                        ? 'currentColor'
                        : 'none'}
                />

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

            <div className="drink-specs">

                <div className="drink-spec">
                    <span>Volume</span>
                    <strong>{drink.volumeMl} ml</strong>
                </div>

                <div className="drink-spec">
                    <span>Caffeine</span>
                    <strong>
                        {drink.caffeineMgPer100ml} mg/100 ml
                    </strong>
                </div>

            </div>

            <div className="drink-card-footer">

                <span className="drink-price">
                    €{Number(drink.price).toFixed(2)}
                </span>

                <Link
                    to={`/brands/${drink.brandId}/drinks/${drink.id}`}
                    className="drink-link"
                >
                    View drink
                    <ArrowRight size={17} />
                </Link>

            </div>

        </article>
    );
}

export default DrinkCard;