import ProductButton from "./ProductButton/ProductButton.tsx";
import React from "react";

interface Props {
    products: IProducts[];
    addProducts: (name: string) => void;
}

const ProductBlock: React.FC<Props> = ({products, addProducts}) => {
    return (
        <div className="block-product">
            <span className="label">Products</span>
            <ProductButton products={products} onAdd={addProducts}/>
        </div>
    );
};

export default ProductBlock;