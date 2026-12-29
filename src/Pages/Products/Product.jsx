
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import ItemModal from "../../Components/Common/Modal/ItemModal";
import { useAuth } from "../../Hooks/useAuth";
import { getProducts } from "../../Services/ProductService/getProductService";
import { useApp } from "../../App";
import Table from "../../Components/Common/Table/Table";
import AddItemButton from "../../Components/Common/Button/AddItemButton";
import {
    setProducts,
    updateProducts
} from "../../Services/ProductService/setProductService";
import { getFields } from "../../Services/config/fieldConfig";
import Pagehead from "../../Components/Common/Table/PageHead";

export default function Product({ name }) {

    const { token } = useAuth();
    const { pagesize, mode, setMode } = useApp();

    const [open, setOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [product, setProduct] = useState([]);
    const [saving, setSaving] = useState(false);

    const fields = getFields(name);

    const getProduct = async () => {
        try {
            const data = await getProducts(token, pagesize, name);
            setProduct(data?.content || []);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load products");
        }
    };

    const handleproductdata = async (data) => {

        if (saving) return;

        setSaving(true);

        try {
            if (selectedProduct) {

                const response = await updateProducts(
                    token,
                    data,
                    name,
                    selectedProduct.id
                );

                // Update existing product in React state
                setProduct((prev) =>
                    prev.map((item) =>
                        item.id === selectedProduct.id
                            ? response
                            : item
                    )
                );

                toast.success("Product updated successfully!");

            } else {

                const response = await setProducts(
                    token,
                    data,
                    name
                );

                setProduct((prev) => [...prev, response]);

                toast.success("Product added successfully!");
            }

            setSelectedProduct(null);
            setOpen(false);
            setMode((prev) => !prev);

        } catch (error) {

            console.error("Product save error:", error);

            toast.error(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );

        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (item) => {
        setSelectedProduct(item);
        setOpen(true);
    };

    useEffect(() => {
        if (!token) return;

        setProduct([]);
        getProduct();

    }, [token, pagesize, name, mode]);

    return (
        <div>
            <Pagehead pagename={name} />

            <Table
                data={product}
                pagename={name}
                fields={fields}
                assignItem={true}
                onEdit={handleEdit}
                edit = {true}
            />

            <ItemModal
                open={open}
                onClose={() => {
                    if (saving) return;

                    setOpen(false);
                    setSelectedProduct(null);
                }}
                fields={fields}
                pagename={name}
                onSave={handleproductdata}
                initialData={selectedProduct}
            />

            {!selectedProduct && (
                <AddItemButton
                    onOpen={() => setOpen(true)}
                    BtnName={
                        name.charAt(0).toUpperCase() + name.slice(1)
                    }
                />
            )}
        </div>
    );
}
