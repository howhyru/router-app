// ===============================
// Home.jsx : 메인 페이지(소개글)
// ===============================

import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div>
            <h1>ElectroShop 환영합니다</h1>
            <p>최신 전자제품들을 저렴한 가격으로 구매할 수 있습니다.</p>
            <hr/>
            <Link to="/products">쇼핑 시작하기</Link>
        </div>
    )
}