import { useState } from 'react';

import ImageEditor from '../common/ImageEditor';

import {
    getImageSettings,
    toImagePayload
} from '../../utils/imageSettings';

import {
    Save,
    LoaderCircle
} from 'lucide-react';

import Modal from '../common/Modal';

function BrandFormModal({
    brand,
    onSubmit,
    onClose,
    loading,
    error
}) {
    const [name, setName] = useState(brand?.name || '');
    const [country, setCountry] = useState(brand?.country || '');
    const [description, setDescription] = useState(
        brand?.description || ''
    );
    const [imageSettings, setImageSettings] = useState(
        () => getImageSettings(brand)
    );

    const isEditing = Boolean(brand);

    function handleSubmit(event) {
        event.preventDefault();

        onSubmit({
            name: name.trim(),
            country: country.trim(),
            description: description.trim() || null,
            ...toImagePayload(imageSettings)
        });
    }

    return (
        <Modal
            title={isEditing ? 'Edit brand' : 'Add brand'}
            onClose={onClose}
            busy={loading}
        >
            <form
                className="modal-form"
                onSubmit={handleSubmit}
            >
                {error && (
                    <div className="form-error" role="alert">
                        {error}
                    </div>
                )}

                <div className="form-group">
                    <label htmlFor="brandName">
                        Brand name *
                    </label>

                    <input
                        id="brandName"
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="e.g. Red Bull"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="brandCountry">
                        Country *
                    </label>

                    <input
                        id="brandCountry"
                        type="text"
                        value={country}
                        onChange={e => setCountry(e.target.value)}
                        placeholder="e.g. Austria"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="brandDescription">
                        Description
                    </label>

                    <textarea
                        id="brandDescription"
                        value={description}
                        onChange={e =>
                            setDescription(e.target.value)
                        }
                        placeholder="Describe the brand..."
                        rows={4}
                    />
                </div>

                <ImageEditor
                    value={imageSettings}
                    onChange={setImageSettings}
                    type="brand"
                    disabled={loading}
                />

                <div className="modal-actions">

                    <button
                        type="button"
                        className="btn btn-outline"
                        onClick={onClose}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={
                            loading ||
                            !name.trim() ||
                            !country.trim()
                        }
                    >
                        {loading ? (
                            <>
                                <LoaderCircle
                                    size={18}
                                    className="spinner"
                                />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save size={18} />
                                {isEditing
                                    ? 'Save changes'
                                    : 'Create brand'}
                            </>
                        )}
                    </button>

                </div>
            </form>
        </Modal>
    );
}

export default BrandFormModal;