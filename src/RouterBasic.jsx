import { useState } from 'react'
import { BrowserRouter, NavLink, Outlet, Route, Routes, useParams, Link, Navigate, useNavigate, useRoutes } from 'react-router-dom'
import styled from 'styled-components'

// css 구문으로 특정 스타일 생성하고 이를 컴포넌트로 정의
const Title = styled.h1`
    color: orange;
    padding: 16px;
    text-decoration: underline;
`

const MyButton = styled.button`
    background: transparent;
    border-radius: 3px;
    border: 2px solid #BF4F74;
    color: #BF4F74;
    margin: 0 1em;
    padding: 0.25em 1em;
`;
const Main = ({user}) =>{
    return(
        <>
        <nav>
            <p>
                <NavLink to='/'>Home</NavLink>
            </p>
            <p>
                <NavLink to='/about'>About</NavLink>
            </p>
            <p>
                <NavLink to='/product'>Product</NavLink>
            </p>
            <p>
                <NavLink to='/blog'>Blog</NavLink>
            </p>
            <p> {user.username == '' ?
                <NavLink to='/login'>Login</NavLink> 
                : (
                    <div>
                        <span>{user.username}님 환영합니다.</span>
                        <NavLink to='/logout'>Logout</NavLink>
                    </div>
                )}
            </p>
            <p>
                <NavLink to='/admin'>Admin</NavLink>
            </p>
        </nav>
        <Outlet />
        </>
    )
}

const Home = () => {
    return(
        <div>
            <Title>HOME page</Title>
            <p>This is HOME component page</p>
            <button>Plain button</button>
            <MyButton>Styled button</MyButton>
        </div>
    )
}
const About = () => {
    return(
        <div>
            <h1 style={{color:'red'}}>About page</h1>
            <p>This is About component page</p>
        </div>
    )
}
const Product = () => {
    return(
        <div>
            <h1>Product page</h1>
            <p>This is Product component page</p>
        </div>
    )
}
const PostData = {
    post1 : {
        title: 'My Best movie review post 1',
        content: '로맨스 영화 감상문 내용...'
    },
    post2 : {
        title: 'My Best movie review post 2',
        content: '액션 영화 감상문 내용...'
    },
    post3 : {
        title: 'My Best movie review post 3',
        content: '스릴러 영화 감상문 내용...'
    },
    post4 : {
        title: 'My Best movie review post 4',
        content: '드라마 감상문 내용...'
    }
};
// PostData 나열하는 컴포넌트
const PostList = () =>{
    return(
        <ul>
            {
                Object.entries(PostData).map(([postid, {title}])=>(
                    <li key={postid}>
                        <Link to={`/blog/${postid}`}>{title}</Link>
                    </li>
                ))
            }
        </ul>
    )
}
// Post 하나를 보여주는 컴포넌트
const Post = () =>{
    const {postid} = useParams(); // postid 매개변수 반환하는 함수 
    const post = PostData[postid];
    const { title, content } = post;
    return(
        <div>
            <h2>{title}</h2>
            <p>{content}</p>
        </div>
    )
}
const Blog = () => {
    return(
        <div>
            <Title>Blog page</Title>
            <p>This is Blog component page</p>
            <Outlet />
        </div>
    )
}
// 관리자 로그인 경우에만 admin 페이지 보이기 
const ProtectRoute = ({user, childern}) => {
    if(!user.admin){ // 현재 로그인 사용자가 admin이 아닌 경우
        return <Navigate to='/login' replace/>
    }
    return childern 
}
const AdminPage = () => {
    return(
        <div>
            <h1>Admin page</h1>
            <p>This is Admin component page</p>
            <Outlet />
        </div>
    )
}

const NotFound = () =>{
    return(
        <div>
            <h1>404: Not Found Error</h1>
            <p>page is not found.</p>
        </div>
    )
}
// login page
const Login = ({setUser, navigate}) => {
    const [input, setInput] = useState({
        username: '',
        password: ''
    })
    // 입력 박스에 입력한 값을 상태변수 input에 저장하는 함수
    const handleInput = (e) => {
        setInput({
            ...input, // 현재 input 객체의 속성들 나열 
            [e.target.name]: e.target.value // 기존 속성 덮어씀
        });
    }
    const handleLogin = () => {
        if(input.username == 'admin' && input.password == '123'){
            setUser({...input, admin: true});
        } else {
            setUser({...input, admin: false});
        }
        alert("로그인 완료. 메인페이지로 이동합니다.");
        navigate('/');
    }
    return(
        <div>
            <h2>User Login</h2>
            <input type='text' name='username' placeholder='username...' 
                onChange={handleInput}/><br/>
            <input type='password' name='password' placeholder='password...' 
                onChange={handleInput}/><br/>
            <button onClick={handleLogin}>Login</button>
            <p>Input User : {input.username} / {input.password}</p>
        </div>
    )
}
const Logout = ({setUser, navigate}) =>{
    setUser({
        username: '',
        password: '',
        admin : false
    });
    // 페이지 이동하기
    //return <Navigate to='/' replace/>
    //navigate('/');
    return <button onClick={()=>navigate('/')}>To HOME</button>
}
const AppRouter = () =>{
    const [user, setUser] = useState({
        username: '',
        password: '',
        admin : false
    })
    const navigate = useNavigate(); // 페이지 이동 함수 반환 
    return (
        <div>
            <Routes>
                <Route path='/' element={<Main user={user}/>}>
                <Route path='/' element={<Home/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/product' element={<Product/>}/>
                <Route path='/blog' element={<Blog />}>
                    <Route index element={<PostList />}/>
                    <Route path=':postid' element={<Post />}/>
                </Route>
                <Route path='/login' element={<Login setUser={setUser}/>}/>
                <Route path='/logout' 
                    element={<Logout setUser={setUser} navigate={navigate}/>}/>
                <Route path='/admin' 
                    element={<ProtectRoute user={user}><AdminPage/></ProtectRoute>}/>
                <Route path='*' element={<NotFound/>}/>
            </Route>
            </Routes>
        </div>
    )
}
// Route 데이터를 객체 형식으로 정의
const MyRoutes = () => {
    const routes = useRoutes([
        {path: '/', element: <Home/>},
        {path: '/about', element: <About/>},
        {path: '/blog', element: <Blog/>,
            children: [
                {index: true, element: <PostList/>},
                {path: ':postid', element: <Post/>}
            ]
        },
        {path: "*", element: <NotFound/>}
    ])
    return routes
}
export default function RouterBasic(){
    return(
        <BrowserRouter>
        <nav>
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/about'>About</NavLink>
            <NavLink to='/blog'>Blog</NavLink>
        </nav>
        <MyRoutes />
        </BrowserRouter>
    );
}
