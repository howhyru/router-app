// ====================================
// Cart.jsx : 장바구니 물품을 나열하는 컴포넌트

import { Link } from "react-router-dom";
import { useCart } from "./CartContext"

// ====================================
export default function Cart() {
    const { items, totalQuantity, totalAmount, clearCart, addItem, removeItem } = useCart();

    if (items.length == 0) {
        return (
            <div>
                <h2>장바구니가 비었습니다</h2>
                <Link to="/products">쇼핑 계속하기</Link>
            </div>
        )
    }
    return (
        <div>
            <h1>장바구니</h1>
            {/* 물품 나열하기 */}
            <table>
                <tbody>
                {items.map((item) => (
                    <tr key={item.id}>
                        <td style={{fontSize: '40px'}}>{item.image}</td>
                        <td>{item.name}</td>
                        <td>
                            <button onClick={()=>removeItem(item.id)}>-</button>
                            <span style={{color: 'red'}}> {item.quantity} </span>
                            <button onClick={()=>addItem(item)}>+</button>
                        </td>
                        <td>
                            {(item.price * item.quantity).toLocaleString()}원
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            <hr/>
            {/* 합계 */}
            <h3>총 {totalQuantity} 개</h3>
            <h3>{totalAmount.toLocaleString()}원</h3>
            <button onClick={clearCart}>장바구니 비우기</button>
            <button>결제하기</button>
            <Link to="/products">쇼핑 계속하기</Link>
        </div>

    )
}