
import React, { useState } from 'react';
import './App.css';

// 1
function Header() {
  return (
    <header style={{backgroundColor: '#f0f0f0', padding: '10px'}}>
      <h2>Sayt Sarlavhasi</h2>
    </header>
  );
}

// 2
function Footer() {
  return (
    <footer style={{
      backgroundColor: '#333',
      color: 'white',
      padding: '10px',
      textAlign: 'center',
      marginTop: '20px'
    }}>
      <p>&copy; Mening Saytim</p>
    </footer>
  );
}

// 3
function Salom({ name }) {
  return <p>Salom, {name}!</p>;
}

function App() {
  // 4
  const [matn, setMatn] = useState('salom');

  // 5
  const [maqolalar] = useState([
    { id: 1, title: "React" },
    { id: 2, title: "JSX" },
    { id: 3, title: "Props" }
  ]);

  return (
    <div className="App">
      {/* 1 */}
      <h1>React ga xush kelibsiz!</h1>
      <hr />
      
      {/* 2 */}
      <Header />
      
      <main style={{padding: '20px'}}>
        {/* 3*/}
        <div>
          <h3>Salomlashish:</h3>
          <Salom name="Ali" />
          <Salom name="Vali" />
          <Salom name="Hasan" />
          <Salom name="Husan" />
        </div>
        
        <hr />
        
        {/* 4*/}
        <div>
          <h3>Matn almashtirish:</h3>
          <h2 style={{color: 'blue'}}>{matn}</h2>
          <button 
            onClick={() => setMatn(matn === 'salom' ? 'hayr' : 'salom')}
            style={{
              padding: '10px 20px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Almashtirish
          </button>
        </div>
        
        <hr />
        
        {/* 5 */}
        <div>
          <h3>Maqolalar ro'yxati:</h3>
          <ul style={{listStyleType: 'none', padding: 0}}>
            {maqolalar.map((maqola) => (
              <li 
                key={maqola.id}
                style={{
                  backgroundColor: '#e8f4f8',
                  margin: '5px 0',
                  padding: '10px',
                  borderRadius: '5px'
                }}
              >
                {maqola.title}
              </li>
            ))}
          </ul>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;