import { useState } from 'react';
import { Star } from 'lucide-react';

function StarRating({
    value = 0,
    onChange,
    readonly = false,
    size = 22,
    disabled = false
}) {
    const [hovered, setHovered] = useState(0);

    const displayedValue = readonly
        ? value
        : hovered || value;

    return (
        <div
            className={`star-rating ${readonly ? 'star-rating-readonly' : ''
                }`}
            onMouseLeave={() => setHovered(0)}
            role="group"
            aria-label={`Rating: ${value} out of 5`}
        >
            {[1, 2, 3, 4, 5].map(star => {
                const filled = star <= displayedValue;

                const icon = (
                    <Star
                        size={size}
                        fill={filled ? 'currentColor' : 'none'}
                        className={filled ? 'star-filled' : 'star-empty'}
                    />
                );

                return readonly ? (
                    <span key={star}>
                        {icon}
                    </span>
                ) : (
                    <button
                        key={star}
                        type="button"
                        className="star-button"
                        onMouseEnter={() => setHovered(star)}
                        onFocus={() => setHovered(star)}
                        onBlur={() => setHovered(0)}
                        onClick={() => onChange(star)}
                        aria-label={`Rate ${star} out of 5`}
                        aria-pressed={value === star}
                        disabled={disabled}
                    >
                        {icon}
                    </button>
                );
            })}
        </div>
    );
}

export default StarRating;