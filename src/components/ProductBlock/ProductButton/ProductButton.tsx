import Button from "../../UI/Button/Button.tsx";


interface ProductListProps {
    products: IProducts[];
    onAdd: (name: string) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onAdd }) => {
    return (
        <>
            {products.map(product => (
                <Button
                    key={product.name}
                    className="btn-product"
                    onClick={() => onAdd(product.name)}
                >
                    <div>{product.itemImg}</div>
                    <div>{product.name}</div>
                    <div>Price: {product.price}</div>
                </Button>
            ))}
        </>
    );
};

export default ProductList;