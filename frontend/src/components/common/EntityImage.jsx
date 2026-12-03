import { useState } from 'react';
import { Layers, Zap } from 'lucide-react';

function EntityImage({
    src,
    alt,
    type = 'brand',
    className = '',
    scale = 1,
    offsetX = 0,
    offsetY = 0,
    background = '#101114'
}) {
    const [failedSrc, setFailedSrc] = useState(null);

    const FallbackIcon = type === 'brand'
        ? Layers
        : Zap;

    const showImage = src && failedSrc !== src;

    return (
        <div
            className={`entity-image ${className}`}
            style={{ backgroundColor: background }}
        >
            {showImage ? (
                <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedSrc(src)}
                    style={{
                        transform: `
                            translate(${offsetX}%, ${offsetY}%)
                            scale(${scale})
                        `
                    }}
                />
            ) : (
                <FallbackIcon
                    size={48}
                    aria-hidden="true"
                />
            )}
        </div>
    );
}

export default EntityImage;