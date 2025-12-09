// ===============================
// Products.jsx : 상품을 전시하는 페이지
// ===============================
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
// 상품 데이터
/*
const products = [
    { id: 1, name: '무선마우스', price: 28000, image: '🖱️', desc: '화이트 색상의 빠른 무선마우스' },
    { id: 2, name: '기계식 키보드', price: 120000, image: '⌨️', desc: '게임에 적합한 기계식 키보드' },
    { id: 3, name: '모니터', price: 28000, image: '🖥️', desc: '화이트 색상의 빠른 무선마우스' },
    { id: 4, name: '헤드폰', price: 12000, image: '🎧', desc: '화이트 색상의 빠른 무선마우스' },
    { id: 5, name: '웹캠', price: 43000, image: '📷', desc: '화이트 색상의 빠른 무선마우스' },
    { id: 6, name: '마이크', price: 28000, image: '🎤', desc: '화이트 색상의 빠른 무선마우스' },
];*/
export default function Products() {
    const { PRODUCTS, addItem } = useCart();  // 컨텍스트에 담긴 PRODUCTS 데이터 가져오기
    // 장바구니 추가하기
    const handleAddToCart = (item) => {
        addItem(item);
        alert(`${item.name} 물품이 장바구니에 추가되었습니다!`);
    }
    return (
        <div>
            <h1>상품 목록</h1>
            <div>
                {PRODUCTS.map(product => (
                    <div key={product.id}>
                        <h3 style={{fontSize: '40px'}}>{product.image}</h3>
                        <div style={{fontSize: '20px'}}>{product.name}({product.price}원)</div>
                        <Link to={`/products/${product.id}`}>상세보기</Link>
                        <button onClick={()=>handleAddToCart(product)}>담기</button>
                    </div>
                ))}
            </div>
        </div>
    )
}