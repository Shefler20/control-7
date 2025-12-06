import {useState} from "react";
import ProductBlock from "../../components/ProductBlock/ProductBlock.tsx";
import OrderResult from "../../components/OrderResult/OrderResult.tsx";


const OrderPage = () => {
    const [products, setProducts] = useState<IProducts[]>([
        { name: 'Tea', price: 50, count: 0, itemImg: '🍵'},
        { name: 'Burger', price: 60, count: 0, itemImg: '🍔' },
        { name: 'Cola', price: 70, count: 0, itemImg: '🥤'},
        { name: 'Fries', price: 80, count: 0, itemImg: '🍟'},
    ]);

    const addProducts = (name: string) => {
        setProducts(prevState => prevState.map(item => {
            if (item.name === name) {
                return {...item, count: item.count + 1};
            } else {
                return item;
            }
        }));
    }

    const addedProducts = products.filter(product => product.count > 0);

    const countProducts = products.reduce((acc, item) => acc + item.count, 0);

    const deleteProduct = (name: string) => {
        setProducts(prevState => prevState.map(item => {
            if (item.name === name) {
                const newCount = item.count > 0 ? item.count - 1 : 0;
                return {...item, count: newCount};
            } else {
                return item;
            }
        }));
    };

    const totalPrice = products.reduce((acc, item) => acc + (item.price * item.count), 0);

    return (
        <>
            <div className="container">
                <ProductBlock products={products} addProducts={addProducts}/>
                <OrderResult
                    addedProducts={addedProducts}
                    countProducts={countProducts}
                    deleteProduct={deleteProduct}
                    totalPrice={totalPrice}
                />
            </div>
        </>
    )
};

export default OrderPage;