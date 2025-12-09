// ===========================
// Main.jsx : 공통 레이아웃(웹페이지 템플릿)

import { Link, NavLink, Outlet } from "react-router-dom";
import { useCart } from "./CartContext";

// ===========================
export default function Main() {
    const { totalQuantity } = useCart();
    return (
        <div>
            {/* 네비게이션 */}
            <Link to='/'>🛒 ElectroShop</Link>
            <div>
                <NavLink to='/'>홈</NavLink> &nbsp;
                <NavLink to='/products'>상품</NavLink> &nbsp;
                <NavLink to='/cart'>장바구니({totalQuantity})</NavLink>
            </div>
            {/* 메인 콘텐츠 */}
            <main>
                <Outlet/> {/* 주소에 따라 바뀌는 실제 콘텐츠(Home, Products 등)가 표시되는 자리 */}
            </main>
        </div>
    )
}