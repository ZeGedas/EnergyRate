import { useRef, useState } from 'react';

import {
    RotateCcw,
    Move,
    ZoomIn
} from 'lucide-react';

import EntityImage from './EntityImage';

import {
    DEFAULT_IMAGE_SETTINGS,
    clamp
} from '../../utils/imageSettings';

const backgroundColors = [
    '#000000',
    '#101114',
    '#1b1d22',
    '#353535',
    '#ffffff',
    '#172719',
    '#301717'
];

function ImageEditor({
    value,
    onChange,
    type = 'brand',
    disabled = false
}) {
    const previewRef = useRef(null);
    const dragRef = useRef(null);

    const [isDragging, setIsDragging] = useState(false);

    let previewUrl = null;

    try {
        const url = new URL(value.imageUrl.trim());

        if (url.protocol === 'https:') {
            previewUrl = url.href;
        }
    } catch {
        // Invalid or incomplete URL
    }

    function updateSettings(changes) {
        onChange({
            ...value,
            ...changes
        });
    }


    // Reset settings, but keep the image URL
    function resetSettings() {
        onChange({
            ...DEFAULT_IMAGE_SETTINGS,
            imageUrl: value.imageUrl
        });
    }


    // Start dragging the image
    function handlePointerDown(event) {
        if (disabled || !previewUrl || event.button !== 0) {
            return;
        }

        const rect = previewRef.current.getBoundingClientRect();

        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            offsetX: value.imageOffsetX,
            offsetY: value.imageOffsetY,
            width: rect.width,
            height: rect.height
        };

        event.currentTarget.setPointerCapture(
            event.pointerId
        );

        setIsDragging(true);
    }


    // Move the image
    function handlePointerMove(event) {
        const drag = dragRef.current;

        if (!drag || drag.pointerId !== event.pointerId) {
            return;
        }

        const deltaX = event.clientX - drag.startX;
        const deltaY = event.clientY - drag.startY;

        const offsetX =
            drag.offsetX + deltaX / drag.width * 100;

        const offsetY =
            drag.offsetY + deltaY / drag.height * 100;

        updateSettings({
            imageOffsetX: clamp(offsetX, -100, 100),
            imageOffsetY: clamp(offsetY, -100, 100)
        });
    }


    // Stop dragging
    function handlePointerUp(event) {
        if (dragRef.current?.pointerId !== event.pointerId) {
            return;
        }

        dragRef.current = null;
        setIsDragging(false);

        if (
            event.currentTarget.hasPointerCapture(
                event.pointerId
            )
        ) {
            event.currentTarget.releasePointerCapture(
                event.pointerId
            );
        }
    }


    return (
        <div className="image-editor">

            {/* Image URL */}

            <div className="form-group">

                <label htmlFor={`${type}ImageUrl`}>
                    Image URL (optional)
                </label>

                <input
                    id={`${type}ImageUrl`}
                    type="url"
                    value={value.imageUrl}
                    onChange={event =>
                        updateSettings({
                            imageUrl: event.target.value
                        })
                    }
                    placeholder="https://example.com/image.png"
                    maxLength={2048}
                    disabled={disabled}
                />

            </div>


            {/* Preview */}

            <div className="image-editor-heading">
                <span>Image preview</span>

                <button
                    type="button"
                    className="image-reset-btn"
                    onClick={resetSettings}
                    disabled={disabled}
                >
                    <RotateCcw size={14} />
                    Reset
                </button>
            </div>

            <div
                ref={previewRef}
                className={
                    `image-editor-preview ${type}-editor-preview ` +
                    `${isDragging ? 'is-dragging' : ''} ` +
                    `${previewUrl && !disabled ? 'is-draggable' : ''}`
                }
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onLostPointerCapture={handlePointerUp}
            >
                <EntityImage
                    src={previewUrl}
                    alt="Image preview"
                    type={type}
                    scale={value.imageScale}
                    offsetX={value.imageOffsetX}
                    offsetY={value.imageOffsetY}
                    background={value.imageBackground}
                    className="editor-preview-image"
                />
            </div>

            <div className="image-editor-hint">
                <Move size={14} />
                Drag the image to reposition it.
            </div>


            {/* Zoom */}

            <div className="image-control">

                <div className="image-control-heading">
                    <label htmlFor={`${type}Scale`}>
                        <ZoomIn size={16} />
                        Zoom
                    </label>

                    <span>
                        {Math.round(value.imageScale * 100)}%
                    </span>
                </div>

                <input
                    id={`${type}Scale`}
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.01"
                    value={value.imageScale}
                    onChange={event =>
                        updateSettings({
                            imageScale: Number(event.target.value)
                        })
                    }
                    disabled={disabled}
                />

            </div>


            {/* Horizontal position */}

            <div className="image-control">

                <div className="image-control-heading">
                    <label htmlFor={`${type}OffsetX`}>
                        Horizontal position
                    </label>

                    <span>
                        {Math.round(value.imageOffsetX)}%
                    </span>
                </div>

                <input
                    id={`${type}OffsetX`}
                    type="range"
                    min="-100"
                    max="100"
                    step="1"
                    value={value.imageOffsetX}
                    onChange={event =>
                        updateSettings({
                            imageOffsetX: Number(event.target.value)
                        })
                    }
                    disabled={disabled}
                />

            </div>


            {/* Vertical position */}

            <div className="image-control">

                <div className="image-control-heading">
                    <label htmlFor={`${type}OffsetY`}>
                        Vertical position
                    </label>

                    <span>
                        {Math.round(value.imageOffsetY)}%
                    </span>
                </div>

                <input
                    id={`${type}OffsetY`}
                    type="range"
                    min="-100"
                    max="100"
                    step="1"
                    value={value.imageOffsetY}
                    onChange={event =>
                        updateSettings({
                            imageOffsetY: Number(event.target.value)
                        })
                    }
                    disabled={disabled}
                />

            </div>


            {/* Background color */}

            <div className="image-control">

                <div className="image-control-heading">
                    <label htmlFor={`${type}Background`}>
                        Background color
                    </label>

                    <span>
                        {value.imageBackground.toUpperCase()}
                    </span>
                </div>

                <div className="image-color-options">

                    {backgroundColors.map(color => (
                        <button
                            key={color}
                            type="button"
                            className={
                                'image-color-swatch ' +
                                (value.imageBackground.toLowerCase() === color
                                    ? 'selected'
                                    : '')
                            }
                            style={{
                                backgroundColor: color
                            }}
                            onClick={() =>
                                updateSettings({
                                    imageBackground: color
                                })
                            }
                            aria-label={`Background ${color}`}
                            aria-pressed={
                                value.imageBackground.toLowerCase() === color
                            }
                            title={color}
                            disabled={disabled}
                        />
                    ))}

                    <input
                        id={`${type}Background`}
                        type="color"
                        className="image-custom-color"
                        value={value.imageBackground}
                        onChange={event =>
                            updateSettings({
                                imageBackground: event.target.value
                            })
                        }
                        title="Choose custom color"
                        disabled={disabled}
                    />

                </div>

            </div>

        </div>
    );
}

export default ImageEditor;