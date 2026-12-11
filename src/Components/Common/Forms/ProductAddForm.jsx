
import { useState } from "react";

import "../../../CSS/form.css";
export default function ProductAddForm({
    fields,
    pagename,
    setProductAdd
}) {

    const [product, setProduct] = useState({
        item: {
            status: "Available",
            quantity: 1
        }
    });

    const handleChange = (fieldName, value) => {

        const keys = fieldName.split(".");
        const newProduct = { ...product };

        let current = newProduct;

        keys.forEach((key, index) => {

            if (index === keys.length - 1) {
                current[key] = value;
            } else {    
                current[key] = { ...current[key] };
                current = current[key];
            }

        });

        setProduct(newProduct);
        setProductAdd(newProduct);
    };

    function getValue(fieldName) {

        const keys = fieldName.split(".");
        let current = product;

        keys.forEach((key) => {
            current = current?.[key];
        });

        return current ?? "";
    }

    return (
        <div className="item-form">

            <h1>Add Form {pagename}</h1>

            <div className="product-card">

                <div className="product-card-header">
                    <h3>{pagename}</h3>
                </div>

                <div className="product-fields">

                    {fields.map((field) => (

                        <div
                            className="form-group"
                            key={field.id}
                        >

                            <label>{field.label}</label>

                          {field.name === "item.status" ? (

                                <select
                                    name={field.name}
                                    value={getValue(field.name) ?? ""}
                                    onChange={(e) =>
                                        handleChange(
                                            field.name,
                                            e.target.value
                                        )
                                    }
                                >
                                    <option value="Available">Available</option>
                                    <option value="Damage">Damage</option>
                                    <option value="Assigned">Assigned</option>
                                </select>

                            ) : field.type === "checkbox" ? (

                                <input
                                    type="checkbox"
                                    name={field.name}
                                    checked={getValue(field.name) ?? false}
                                    onChange={(e) =>
                                        handleChange(
                                            field.name,
                                            e.target.checked
                                        )
                                    }
                                />

                            ) : (

                                <input
                                    type={field.type}
                                    name={field.name}
                                    value={getValue(field.name) ?? ""}
                                    readOnly={
                                        field.name === "item.quantity" &&
                                        pagename !== "items"
                                    }
                                    onChange={(e) =>
                                        handleChange(
                                            field.name,
                                            e.target.value
                                        )
                                    }
                                />

                            )}
                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}
