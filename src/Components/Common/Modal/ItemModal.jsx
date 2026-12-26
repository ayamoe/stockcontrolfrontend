
import "./modal.css";
import Forms from "../Forms/Forms";
import { useEffect, useState } from "react";
import { getFields } from "../../../Services/config/fieldConfig";

export default function ItemModal({
    open,
    onClose,
    fields = [],
    pagename = "",
    onSave,
    initialData = null
}) {
    const [productData, setProductData] = useState({});
    const extraFields = getFields("items");
    const isDirectItem = pagename === "ittools" || pagename === "cable";
    const modalFields = isDirectItem ? fields : [...fields, ...extraFields];

    useEffect(() => {
        if (open) {
            setProductData(initialData || {});
        }
    }, [open, initialData]);

    const saveProductData = () => {
        onSave(productData);
        onClose();
    };

    if (!open) return null;

    return (
        <div className="item-modal-overlay">
            <div className="item-modal">
                <button
                    type="button"
                    className="item-modal-close"
                    onClick={onClose}
                >
                    ×
                </button>
                <Forms
                    fields={modalFields}
                    pagename={pagename}
                    setProductAdd={setProductData}
                    initialData={initialData}
                />
                <button type="button" onClick={saveProductData}>
                    {initialData ? "Update" : "Save"}
                </button>
            </div>
        </div>
    );
}
