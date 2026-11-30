import { useState } from 'react';
import { FiMinus } from 'react-icons/fi';
import { FiPlus } from 'react-icons/fi';

function OrderQuantity(){
    const [count, setCount] = useState(0);
    const increment = () => {
        if (count < 10) {
            setCount((count) => count + 1);
        }
    }
    const decrement = () => {
        if (count > 0) {
            setCount((count) => count - 1);
        }
    }
    return(
        <>
            <div className="clicker">
                <p className='clicker'>
                    <i className='quantity' onClick={decrement}>
                        <FiMinus />
                    </i>
                    <button className='counter'>
                        <p><strong>{count}</strong></p>
                    </button>
                    <i className='quantity' onClick={increment}>
                        <FiPlus />
                    </i>
                </p>
            </div>
        </>
    )
}
export default OrderQuantity;