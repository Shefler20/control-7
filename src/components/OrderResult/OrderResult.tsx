import ProductOrder from "./ProductOrder/ProductOrder.tsx";
import SumTotalPrice from "./SumTotalPrice/SumTotalPrice.tsx";

interface OrderResultProps {
    addedProducts: IProducts[];
    countProducts: number;
    totalPrice: number;
    deleteProduct: (name: string) => void;
}

const OrderResult: React.FC<OrderResultProps> = ({ addedProducts, countProducts, totalPrice, deleteProduct }) => {
    return (
        <div className="block-product">
            <span className="label">Result</span>
            {countProducts === 0 ? (
                <p>Please, add products!</p>
            ) : (
                <>
                    {addedProducts.map((product) => (
                        <ProductOrder
                            key={product.name}
                            name={product.name}
                            count={product.count}
                            price={product.price}
                            itemImg={product.itemImg}
                            deleteProduct={deleteProduct}
                        />
                    ))}
                    <SumTotalPrice totalPrice={totalPrice} />
                </>
            )}
        </div>
    );
};

export default OrderResult;
