import { useState } from 'react';
import { Save, LoaderCircle } from 'lucide-react';

import ImageEditor from '../common/ImageEditor';

import {
    getImageSettings,
    toImagePayload
} from '../../utils/imageSettings';

import Modal from '../common/Modal';

function DrinkFormModal({
    drink,
    onSubmit,
    onClose,
    loading,
    error
}) {
    const [name, setName] = useState(drink?.name ?? '');
    const [flavor, setFlavor] = useState(drink?.flavor ?? '');

    const [caffeine, setCaffeine] = useState(
        drink?.caffeineMgPer100ml ?? ''
    );

    const [volume, setVolume] = useState(
        drink?.volumeMl ?? ''
    );

    const [price, setPrice] = useState(
        drink?.price ?? ''
    );

    const [imageSettings, setImageSettings] = useState(
        () => getImageSettings(drink)
    );


    const isEditing = Boolean(drink);

    function handleSubmit(event) {
        event.preventDefault();

        onSubmit({
            name: name.trim(),
            flavor: flavor.trim(),
            caffeineMgPer100ml: Number(caffeine),
            volumeMl: Number(volume),
            price: Number(price),
            ...toImagePayload(imageSettings)
        });
    }

    return (
        <Modal
            title={isEditing ? 'Edit drink' : 'Add drink'}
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
                    <label htmlFor="drinkName">
                        Drink name *
                    </label>

                    <input
                        id="drinkName"
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="e.g. Monster Ultra"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="drinkFlavor">
                        Flavor *
                    </label>

                    <input
                        id="drinkFlavor"
                        type="text"
                        value={flavor}
                        onChange={e => setFlavor(e.target.value)}
                        placeholder="e.g. Citrus"
                        required
                    />
                </div>

                <div className="form-row">

                    <div className="form-group">
                        <label htmlFor="drinkCaffeine">
                            Caffeine (mg/100 ml) *
                        </label>

                        <input
                            id="drinkCaffeine"
                            type="number"
                            min="0"
                            step="0.01"
                            value={caffeine}
                            onChange={e =>
                                setCaffeine(e.target.value)
                            }
                            placeholder="32"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="drinkVolume">
                            Volume (ml) *
                        </label>

                        <input
                            id="drinkVolume"
                            type="number"
                            min="1"
                            step="1"
                            value={volume}
                            onChange={e =>
                                setVolume(e.target.value)
                            }
                            placeholder="500"
                            required
                        />
                    </div>

                </div>

                <div className="form-group">
                    <label htmlFor="drinkPrice">
                        Price (€) *
                    </label>

                    <input
                        id="drinkPrice"
                        type="number"
                        min="0"
                        step="0.01"
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        placeholder="1.99"
                        required
                    />
                </div>

                <ImageEditor
                    value={imageSettings}
                    onChange={setImageSettings}
                    type="drink"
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
                            !flavor.trim()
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
                                    : 'Create drink'}
                            </>
                        )}
                    </button>

                </div>
            </form>
        </Modal>
    );
}

export default DrinkFormModal;