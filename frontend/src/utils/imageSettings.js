export const DEFAULT_IMAGE_SETTINGS = {
    imageUrl: '',
    imageScale: 1,
    imageOffsetX: 0,
    imageOffsetY: 0,
    imageBackground: '#101114'
};

export function getImageSettings(entity) {
    return {
        imageUrl: entity?.imageUrl ?? '',
        imageScale: entity?.imageScale ?? 1,
        imageOffsetX: entity?.imageOffsetX ?? 0,
        imageOffsetY: entity?.imageOffsetY ?? 0,
        imageBackground:
            entity?.imageBackground ?? '#101114'
    };
}

export function toImagePayload(settings) {
    return {
        ...settings,
        imageUrl: settings.imageUrl.trim() || null
    };
}

export function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}