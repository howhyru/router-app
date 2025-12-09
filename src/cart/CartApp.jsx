// =============================
// CartApp.jsx : 리액트 라우팅 설정
// =============================
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Main from "./Main";
import Home from "./Home";
import Products from "./Products";
import ProductDetail from "./ProductDetail";
import { CartProvider } from "./CartContext";
import Cart from "./Cart";
export default function CartApp() {
    return (
        <BrowserRouter>
            <CartProvider>
                <Routes>
                    <Route path="/" element={<Main />}>
                        <Route path="/" element={<Home />}/>
                        <Route path="/products" element={<Products />}/>
                        <Route path="/products/:id" element={<ProductDetail />}/>
                        <Route path="/cart" element={<Cart />} />
                    </Route>
                </Routes>
            </CartProvider>
        </BrowserRouter>
    )
}