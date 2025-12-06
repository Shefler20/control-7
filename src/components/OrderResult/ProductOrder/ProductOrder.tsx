import Button from "../../UI/Button/Button.tsx";

interface Props {
    name: string;
    count: number;
    price: number;
    deleteProduct: (name: string) => void;
    itemImg: string;
}

const ProductOrder: React.FC<Props> = ({ name, count, price, deleteProduct, itemImg}) => {
    return (
        <div>
            {name}
            <span>{itemImg}</span>
            <strong> X{count} </strong>
            <strong> ({count * price}) </strong>
            <Button text="X" onClick={() => deleteProduct(name)} />
        </div>
    );
};

export default ProductOrder;