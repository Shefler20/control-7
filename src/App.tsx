
import './App.css'
import {useState} from "react";
import Button from "./components/UI/Button/Button.tsx";

const App = () => {
    const [products, setProducts] = useState<IProducts[]>([
        { name: 'Tea', price: 50, count: 0 },
        { name: 'Burger', price: 60, count: 0 },
        { name: 'Cola', price: 70, count: 0 },
        { name: 'Fries', price: 80, count: 0 },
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
            <div className="block-product">
                <span className="label">Products</span>
                {products.map((product) => (
                    <Button
                        key={product.name}
                        className='btn-product'
                        onClick={() => addProducts(product.name)}
                    >
                        <div className="icon">⭐</div>
                        <div>{product.name}</div>
                        <div>Price: {product.price}</div>
                    </Button>
                ))}
            </div>
            <div className="block-product">
                <span className="label">Result</span>
                {countProducts === 0 ?
                <p>Please, add products!</p>:
                    addedProducts.map((product) => (
                        <div key={product.name}>{product.name}
                            <strong>X{product.count}</strong>
                            <strong>({product.count * product.price})</strong>
                            <Button text='X' onClick={() => deleteProduct(product.name)} />
                        </div>
                    ))
                }
                <div>Total Price: <strong>{totalPrice}</strong></div>
            </div>
        </div>
    </>
  )
};

export default App
