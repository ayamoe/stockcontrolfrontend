
import "./CommonModal.css";


export default function CommonModal({
    show,
    title,
    value,
    onChange,
    onSubmit,
    onClose
}) {
    if (!show) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">

                <h3>{title}</h3>

                <form onSubmit={onSubmit}>

                    {Object.keys(value).map(key => (
                        <div className="form-group" key={key}>

                            <label>
                                {key.charAt(0).toUpperCase() + key.slice(1)}
                            </label>

                            <input
                                type="text"
                                name={key}
                                value={value[key] ?? ""}
                                onChange={onChange}
                                placeholder={`Enter ${key}`}
                            />

                        </div>
                    ))}

                    <div className="modal-actions">
                        <button type="submit">Save</button>

                        <button type="button" onClick={onClose}>
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
