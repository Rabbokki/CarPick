import './App.css'
import { Link } from 'react-router-dom'

function App() {
  const access = localStorage.getItem('access')
  return (
    <div style={{ padding: 24 }}>
      <h1>carPick</h1>
      {access ? (
        <>
          <p>로그인 상태입니다.</p>
          <button onClick={() => { localStorage.clear(); location.reload(); }}>로그아웃</button>
        </>
      ) : (
        <p>
          <Link to="/login">로그인</Link> 또는 <Link to="/register">회원가입</Link>
        </p>
      )}
    </div>
  )
}

export default App
