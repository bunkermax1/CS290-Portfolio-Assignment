import products from '../data/products.js';
import OrderRow from './OrderRow.jsx';

function OrderPage({products}){
    return (
        <>
            <h2>Order</h2>
            <article>
                <table>
                    <caption>Available Products</caption>
                    <thead>
                        <tr>
                            <th>Company</th>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Quantity</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => 
                            <OrderRow 
                                product={product} 
                                key={product.id} 
                            />)}
                    </tbody>
                </table>
            </article>
        </>
    )
}
export default OrderPage;