
import { useState } from 'react';
import './App.css';

//1
function Header() {
  return (
    <header>
      <h2>Sayt Sarlavhasi</h2>
    </header>
  );
}

//2
function Footer() {
  return (
    <footer>
      <p>&copy; Mening Saytim</p>
    </footer>
  );
}

//3
function Salom({ name }) {
  return (
    <div>
      <p>Salom, {name}!</p>
    </div>
  );
}

function App() {
  //4
  const [matn, setMatn] = useState('salom');

  //5
  const [maqolalar] = useState([
    { id: 1, title: "React" },
    { id: 2, title: "JSX" },
    { id: 3, title: "Props" }
  ]);

  return (
    <div className="App">
      {/*1*/}
      <h1>React ga xush kelibsiz!</h1>
      
      <hr />
      
      {/*2*/}
      <Header />
      <main>
        <p>Asosiy kontent</p>
      </main>
      <Footer />
      
      <hr />
      
      {/* 3 */}
      <h2>Salomlashish:</h2>
      <Salom name="Ali" />
      <Salom name="Vali" />
      <Salom name="Hasan" />
      <Salom name="Husan" />
      
      <hr />
      
      {/*4*/}
      <h2>Matn almashtirish:</h2>
      <h3>{matn}</h3>
      <button onClick={() => setMatn(matn === 'salom' ? 'hayr' : 'salom')}>
        Almashtirish
      </button>
      
      <hr />
      
      {/* 5 */}
      <h2>Maqolalar ro'yxati:</h2>
      <ul>
        {maqolalar.map((maqola) => (
          <li key={maqola.id}>{maqola.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;