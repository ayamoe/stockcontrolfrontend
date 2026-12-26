
import { useEffect, useState } from "react";
import ItemModal from "../../Components/Common/Modal/ItemModal";
import { useAuth } from "../../Hooks/useAuth";
import { getProducts } from "../../Services/ProductService/getProductService";
import { useApp } from "../../App";
import Table from "../../Components/Common/Table/Table";
import AddItemButton from "../../Components/Common/Button/AddItemButton";
import { setProducts, updateProducts } from "../../Services/ProductService/setProductService";
import { getFields } from "../../Services/config/fieldConfig";
import Pagehead from "../../Components/Common/Table/PageHead";

export default function Product({ name }) {

    const { token } = useAuth();
    const { pagesize, mode, setMode } = useApp();

    const [open, setOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const fields = getFields(name);

    const [product, setProduct] = useState([]);

    const getProduct = async () => {
        const data = await getProducts(token, pagesize, name);
        setProduct(data?.content || []);
        console.log(data)
    };

    const handleproductdata = async (data) => {
        if (selectedProduct) {
            const response = await updateProducts(
                token,
                data,
                name,
                selectedProduct.id
            );

            updateProducts((prev) =>
                prev.map((item) =>
                    item.id === selectedProduct.id ? response : item
                )
            );
        } else {
            const response = await setProducts(token, data, name);
            setProduct((prev) => [...prev, response]);
            console.log(data);
        }

        setSelectedProduct(null);
        setOpen(false);
        setMode(!mode);
    };

    const handleEdit = (item) => {
        console.log("edit",item);
        
        setSelectedProduct(item);
        console.log(item)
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
            />

            <ItemModal
                open={open}
                onClose={() => {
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
                    BtnName={name.charAt(0).toUpperCase() + name.slice(1)}
                />
            )}
        </div>
    );
}
