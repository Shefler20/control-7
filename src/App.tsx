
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

  return (
    <>
        <div className="container">
            <div className="block-product">
                <span className="label">Products</span>
                {products.map((product) => (
                    <Button
                        key={product.name}
                        className='btn-product'
                    >
                        <div className="icon">⭐</div>
                        <div>{product.name}</div>
                        <div>Price: {product.price}</div>
                    </Button>
                ))}
            </div>
        </div>
    </>
  )
};

export default App
