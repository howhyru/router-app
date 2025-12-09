// =====================================
// ProductDetail.jsx : 선택된 상품의 상세 정보를 보여주기
// =====================================
import { useParams, Link, useNavigate } from "react-router-dom"
import { useCart } from "./CartContext";
export default function ProductDetail() {
    const { PRODUCTS, addItem } = useCart();
    const navigate = useNavigate();
    const { id } = useParams(); // URL 상에 전달되는 id 값을 가져오기 
    // 장바구니 추가하기
    const handleAddToCart = (item) => {
        addItem(item);
        alert(`${item.name} 물품이 장바구니에 추가되었습니다!`);
        // 장바구니 이동하기
        navigate('/cart');
    }
    const product = PRODUCTS.find(p => p.id == Number(id))
    if (!product) {
        return (
            <div>
                <h3>상품을 찾을 수 없습니다.</h3>
            </div>
        );
    }
    return (
        <div>
            <div style={{fontSize: '60px'}}>{product.image}</div>
            <h3>{product.name}</h3>
            <div>{product.price}원</div>
            <div>{product.desc}</div>
            <Link to='/products'>목록으로</Link>
            <button onClick={()=>handleAddToCart(product)}>장바구니 담기</button>
        </div>
    )
}