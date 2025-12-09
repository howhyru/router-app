// =================================================
// CartContext.jsx : Context, useReducer 전역 상태 관리
// =================================================

import { createContext, useContext, useReducer } from "react";

// 장바구니 초기상태
const initialState = {
    items: [],  // 장바구니
    totalAmount: 0,   // 장바구니 합계금액
    totalQuantity: 0 // 장바구니 물품 총개수
};
// Reducer 함수 : (현재상태, 액션) => 새로운 상태 반환하는 함수
function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM': {   // 장바구니에 물품을 추가하는(수량증가하는) 액션
            // 추가할 물품이 이미 장바구니에 존재하는 확인
            const existingIndex = state.items.findIndex(
                item => item.id === action.payload.id
            );
            let newItems;  // 새로운 장바구니 물품배열
            if (existingIndex >= 0) { // 추가할 물품이 장바구니에 존재하는 경우 수량만 증가
                newItems = [...state.items]; // 장바구니 배열 복사
                newItems[existingIndex].quantity += 1;
            } else { // 장바구니에 물품 추가
                newItems = [...state.items, { ...action.payload, quantity: 1 }];
            }
            return {
                ...state,
                items: newItems,
                totalQuantity: state.totalQuantity + 1,
                totalAmount: state.totalAmount + action.payload.price
            }
        }
        case 'REMOVE_ITEM': { // 장바구니에서 물품 삭제하는(수량감소하는) 액션
            // 장바구니에 존재하는 확인
            const existingIndex = state.items.findIndex(
                item => item.id === action.payload
            );
            const item = state.items[existingIndex]; // 장바구니에 있는 물품 가져오기
            let newItems;  // 새로운 장바구니 배열
            if (item.quantity == 1) { // 수량이 1이므로 물품을 제거
                newItems = state.items.filter(item => item.id != action.payload);
            } else { // 수량 감소
                newItems = [...state.items];
                newItems[existingIndex].quantity -= 1;
            }
            return {
                ...state,
                items: newItems,
                totalQuantity: state.totalQuantity - 1,
                totalAmount: state.totalAmount - item.price
            }
        }
        case 'CLEAR_CART': {  // 장바구니 비우기
            return initialState; // 초기화 상태 반환 
        }
        default: return state;
    }
}
// Context 생성
const CartContext = createContext();

// Context Provider 컴포넌트 정의
export function CartProvider({ children }) {
    // 상품 데이터
    const products = [
    { id: 1, name: '무선마우스', price: 28000, image: '🖱️', desc: '화이트 색상의 빠른 무선마우스' },
    { id: 2, name: '기계식 키보드', price: 120000, image: '⌨️', desc: '게임에 적합한 기계식 키보드' },
    { id: 3, name: '모니터', price: 28000, image: '🖥️', desc: '화이트 색상의 빠른 무선마우스' },
    { id: 4, name: '헤드폰', price: 12000, image: '🎧', desc: '화이트 색상의 빠른 무선마우스' },
    { id: 5, name: '웹캠', price: 43000, image: '📷', desc: '화이트 색상의 빠른 무선마우스' },
    { id: 6, name: '마이크', price: 28000, image: '🎤', desc: '화이트 색상의 빠른 무선마우스' },
    ];
    // useReducer 함수 호출
    const [state, dispatch] = useReducer(cartReducer, initialState);
    // 장바구니에 물품 추가하는 함수 정의
    const addItem = (item) => {
        dispatch({ type: 'ADD_ITEM', payload: item });  // cartReducer 함수 호출
    }
    const removeItem = (id) => {
        dispatch({ type: 'REMOVE_ITEM', payload: id });
    }
    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    }

    // 컨텍스트에 저장할 데이터들의 객체 
    const value = {
        PRODUCTS: products,
        items: state.items,    // 장바구니 물품 배열
        addItem,
        removeItem,
        clearCart,
        totalQuantity: state.totalQuantity,
        totalAmount: state.totalAmount,
    }
    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// 커스텀후크 정의
export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
}