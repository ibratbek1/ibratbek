import React, { useState } from 'react';
import './App.css';

// ========== KOMPONENTLAR ==========

// 1. Header komponenti
function Header() {
  return (
    <header style={{ backgroundColor: '#4CAF50', color: 'white', padding: '15px', textAlign: 'center' }}>
      <h2>🖥️ React Amaliy Ishlar</h2>
    </header>
  );
}

// 2. Footer komponenti
function Footer() {
  return (
    <footer style={{
      backgroundColor: '#333',
      color: 'white',
      padding: '15px',
      textAlign: 'center',
      marginTop: '30px',
      fontSize: '14px'
    }}>
      <p>&copy; 2024 React Darslari. Barcha huquqlar himoyalangan.</p>
    </footer>
  );
}

// 3. Salom komponenti
function Salom({ name }) {
  return (
    <div style={{
      display: 'inline-block',
      backgroundColor: '#e8f4f8',
      padding: '10px 20px',
      margin: '5px',
      borderRadius: '20px',
      border: '1px solid #b3e0f2'
    }}>
      👋 Salom, <strong>{name}</strong>!
    </div>
  );
}

// 7. Card komponenti
function Card({ title, img, text }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '15px',
      padding: '20px',
      margin: '15px',
      width: '280px',
      boxShadow: '0 6px 12px rgba(0,0,0,0.1)',
      backgroundColor: 'white',
      transition: 'transform 0.3s'
    }}>
      <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>{title}</h3>
      <img 
        src={img} 
        alt={title}
        style={{
          width: '100%',
          height: '180px',
          objectFit: 'cover',
          borderRadius: '10px',
          marginBottom: '15px',
          border: '1px solid #eee'
        }}
      />
      <p style={{ color: '#555', lineHeight: '1.5' }}>{text}</p>
    </div>
  );
}

// 8. MyButton komponenti
function MyButton({ color, text }) {
  const handleClick = () => {
    alert(`"${text}" tugmasi bosildi! ✅`);
  };

  return (
    <button
      onClick={handleClick}
      style={{
        backgroundColor: color,
        color: 'white',
        border: 'none',
        padding: '12px 25px',
        borderRadius: '8px',
        fontSize: '16px',
        margin: '8px',
        cursor: 'pointer',
        fontWeight: 'bold',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        transition: 'all 0.3s',
        minWidth: '120px'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-3px)';
        e.target.style.boxShadow = '0 6px 8px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
      }}
    >
      {text}
    </button>
  );
}

// ========== ASOSIY APP KOMPONENTI ==========
function App() {
  // 4. Matn almashtirish uchun state
  const [matn, setMatn] = useState('salom');
  
  // 5. Maqolalar ro'yxati
  const [maqolalar] = useState([
    { id: 1, title: "React - Frontend Kutubxonasi", color: "#3498db" },
    { id: 2, title: "JSX - HTML va JavaScript", color: "#2ecc71" },
    { id: 3, title: "Props - Ma'lumot uzatish", color: "#e74c3c" },
    { id: 4, title: "State - Holatni boshqarish", color: "#f39c12" },
    { id: 5, title: "Components - Qayta ishlatiladigan bloklar", color: "#9b59b6" }
  ]);
  
  // 6. O'chirish uchun elementlar
  const [items, setItems] = useState([
    'React komponentlari',
    'State va Props', 
    'Event Handling',
    'Conditional Rendering',
    'List va Keys'
  ]);
  
  // 9. Input uchun state
  const [inputValue, setInputValue] = useState('');
  
  // 10. O'quvchilar ro'yxati
  const [students] = useState([
    { id: 1, ismi: "Ali", yoshi: 16, ball: 95 },
    { id: 2, ismi: "Laylo", yoshi: 17, ball: 88 },
    { id: 3, ismi: "Sardor", yoshi: 16, ball: 92 },
    { id: 4, ismi: "Malika", yoshi: 18, ball: 97 },
    { id: 5, ismi: "Javohir", yoshi: 17, ball: 85 },
    { id: 6, ismi: "Sevara", yoshi: 16, ball: 90 }
  ]);

  // 6. Elementni o'chirish funktsiyasi
  const deleteItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  // 4. Matn almashtirish funktsiyasi
  const toggleMatn = () => {
    setMatn(matn === 'salom' ? 'hayr' : 'salom');
  };

  // ========== STYLES ==========
  const sectionStyle = {
    backgroundColor: 'white',
    padding: '25px',
    margin: '25px 0',
    borderRadius: '12px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
    borderLeft: '5px solid #4CAF50'
  };

  const sectionTitleStyle = {
    color: '#2c3e50',
    borderBottom: '2px solid #eee',
    paddingBottom: '10px',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  };

  const counterStyle = {
    backgroundColor: '#4CAF50',
    color: 'white',
    borderRadius: '50%',
    width: '30px',
    height: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px'
  };

  return (
    <div className="App" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <Header />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        
        {/* 3. Salomlashish */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>
            <span style={counterStyle}>3</span>
            Salomlashish Komponenti
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <Salom name="Ali" />
            <Salom name="Vali" />
            <Salom name="Hasan" />
            <Salom name="Husan" />
            <Salom name="Olim" />
            <Salom name="Farida" />
          </div>
        </div>

        {/* 4. Matn almashtirish */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>
            <span style={counterStyle}>4</span>
            State bilan Matn Almashtirish
          </h3>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ 
              color: matn === 'salom' ? '#2ecc71' : '#e74c3c', 
              fontSize: '48px',
              margin: '20px 0',
              textTransform: 'uppercase'
            }}>
              {matn}
            </h2>
            <button 
              onClick={toggleMatn}
              style={{
                padding: '12px 30px',
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                boxShadow: '0 4px 6px rgba(52, 152, 219, 0.3)'
              }}
            >
              Matnni almashtirish 🔄
            </button>
            <p style={{ marginTop: '15px', color: '#7f8c8d' }}>
              Bosganda: "{matn}" → "{matn === 'salom' ? 'hayr' : 'salom'}"
            </p>
          </div>
        </div>

        {/* 5. Maqolalar ro'yxati */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>
            <span style={counterStyle}>5</span>
            Maqolalar Ro'yxati (map yordamida)
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
            {maqolalar.map((maqola) => (
              <div 
                key={maqola.id}
                style={{
                  backgroundColor: maqola.color + '15',
                  padding: '20px',
                  borderRadius: '10px',
                  border: `2px solid ${maqola.color}`,
                  transition: 'transform 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{
                  backgroundColor: maqola.color,
                  color: 'white',
                  width: '35px',
                  height: '35px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '15px',
                  fontSize: '18px',
                  fontWeight: 'bold'
                }}>
                  {maqola.id}
                </div>
                <h4 style={{ color: maqola.color, margin: 0 }}>{maqola.title}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Elementlarni o'chirish */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>
            <span style={counterStyle}>6</span>
            Elementlarni O'chirish (Delete tugmasi)
          </h3>
          <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '10px' }}>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {items.map((item, index) => (
                <li 
                  key={index}
                  style={{
                    backgroundColor: 'white',
                    margin: '10px 0',
                    padding: '15px 20px',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{
                      backgroundColor: '#3498db',
                      color: 'white',
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                      fontWeight: 'bold'
                    }}>
                      {index + 1}
                    </div>
                    <span style={{ fontSize: '16px' }}>{item}</span>
                  </div>
                  <button 
                    onClick={() => deleteItem(index)}
                    style={{
                      backgroundColor: '#e74c3c',
                      color: 'white',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    ❌ Delete
                  </button>
                </li>
              ))}
            </ul>
            {items.length === 0 && (
              <div style={{ textAlign: 'center', padding: '30px', color: '#7f8c8d' }}>
                <p style={{ fontSize: '18px' }}>📭 Barcha elementlar o'chirildi</p>
                <button 
                  onClick={() => setItems(['React komponentlari', 'State va Props', 'Event Handling', 'Conditional Rendering', 'List va Keys'])}
                  style={{
                    marginTop: '15px',
                    padding: '10px 20px',
                    backgroundColor: '#2ecc71',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  🔄 Elementlarni qayta yuklash
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 7. Card komponentlari */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>
            <span style={counterStyle}>7</span>
            Card Komponentlari (Props bilan)
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
            <Card 
              title="React JS"
              img="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop"
              text="React - Facebook tomonidan yaratilgan JavaScript kutubxonasi bo'lib, interaktiv UI yaratish uchun ishlatiladi."
            />
            <Card 
              title="JavaScript ES6+"
              img="https://images.unsplash.com/photo-1627398242454-45a1465c2479?w-400&h=300&fit=crop"
              text="JavaScript - veb dasturlashning asosiy tili bo'lib, brauzerlarda ishlaydigan dinamik kontent yaratish imkonini beradi."
            />
            <Card 
              title="CSS3 Styling"
              img="https://images.unsplash.com/photo-1523437113738-bbd3cc89fb19?w=400&h=300&fit=crop"
              text="CSS3 - veb-sahifalarning vizual ko'rinishini boshqarish uchun ishlatiladigan uslublar tili."
            />
          </div>
        </div>

        {/* 8. MyButton komponentlari */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>
            <span style={counterStyle}>8</span>
            MyButton Komponenti (Props bilan)
          </h3>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '15px' }}>
              <MyButton color="#3498db" text="Tasdiqlash" />
              <MyButton color="#2ecc71" text="Saqlash" />
              <MyButton color="#e74c3c" text="Bekor qilish" />
              <MyButton color="#f39c12" text="Ogohlantirish" />
              <MyButton color="#9b59b6" text="Maxsus" />
              <MyButton color="#1abc9c" text="Muvaffaqiyat" />
            </div>
            <p style={{ marginTop: '20px', color: '#7f8c8d' }}>
              Har qanday tugmani bosing va Alert xabarni ko'ring!
            </p>
          </div>
        </div>

        {/* 9. Live Input Preview */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>
            <span style={counterStyle}>9</span>
            Live Input Preview (Jonli ko'rinish)
          </h3>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Bu yerga matn yozing..."
              style={{
                width: '100%',
                padding: '15px',
                fontSize: '18px',
                borderRadius: '10px',
                border: '2px solid #ddd',
                outline: 'none',
                transition: 'border 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3498db'}
              onBlur={(e) => e.target.style.borderColor = '#ddd'}
            />
            
            <div style={{ 
              marginTop: '30px',
              padding: '25px',
              backgroundColor: '#f8f9fa',
              borderRadius: '10px',
              border: '2px dashed #ddd'
            }}>
              <h4 style={{ marginTop: 0, color: '#2c3e50' }}>🔍 Jonli Ko'rinish:</h4>
              <div style={{
                backgroundColor: 'white',
                padding: '25px',
                borderRadius: '8px',
                minHeight: '100px',
                border: '1px solid #eee',
                fontSize: '20px',
                color: inputValue ? '#2c3e50' : '#95a5a6',
                fontStyle: inputValue ? 'normal' : 'italic'
              }}>
                {inputValue || "Hali matn kiritilmagan..."}
              </div>
            </div>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '15px',
              marginTop: '25px'
            }}>
              <div style={{ backgroundColor: '#e8f4f8', padding: '15px', borderRadius: '8px' }}>
                <h5 style={{ margin: '0 0 10px 0', color: '#3498db' }}>📊 Statistika</h5>
                <p>Belgilar soni: <strong>{inputValue.length}</strong></p>
                <p>So'zlar soni: <strong>{inputValue.trim() === '' ? 0 : inputValue.trim().split(/\s+/).length}</strong></p>
                <p>Qatorlar soni: <strong>{inputValue.split('\n').length}</strong></p>
              </div>
              
              <div style={{ backgroundColor: '#f0f8e8', padding: '15px', borderRadius: '8px' }}>
                <h5 style={{ margin: '0 0 10px 0', color: '#27ae60' }}>ℹ️ Ma'lumot</h5>
                <p>Matn bo'sh: <strong>{inputValue.trim() === '' ? '✅ Ha' : '❌ Yo\'q'}</strong></p>
                <p>Raqamlar: <strong>{inputValue.replace(/[^0-9]/g, '').length}</strong></p>
                <p>Harflar: <strong>{inputValue.replace(/[^a-zA-Zа-яА-Я]/g, '').length}</strong></p>
              </div>
            </div>
          </div>
        </div>

        {/* 10. O'quvchilar ro'yxati */}
        <div style={sectionStyle}>
          <h3 style={sectionTitleStyle}>
            <span style={counterStyle}>10</span>
            O'quvchilar Ro'yxati (map bilan)
          </h3>
          
          {/* Jadval shaklida */}
          <div style={{ overflowX: 'auto', marginBottom: '40px' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              marginTop: '20px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.05)'
            }}>
              <thead>
                <tr style={{ 
                  backgroundColor: '#2c3e50',
                  color: 'white'
                }}>
                  <th style={{ padding: '15px', textAlign: 'center', border: '1px solid #34495e' }}>T/r</th>
                  <th style={{ padding: '15px', textAlign: 'left', border: '1px solid #34495e' }}>Ismi</th>
                  <th style={{ padding: '15px', textAlign: 'center', border: '1px solid #34495e' }}>Yoshi</th>
                  <th style={{ padding: '15px', textAlign: 'center', border: '1px solid #34495e' }}>Bali</th>
                  <th style={{ padding: '15px', textAlign: 'center', border: '1px solid #34495e' }}>Holati</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr 
                    key={student.id}
                    style={{ 
                      backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
                      transition: 'background-color 0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e8f4f8'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'white' : '#f8f9fa'}
                  >
                    <td style={{ 
                      padding: '15px', 
                      textAlign: 'center', 
                      border: '1px solid #eee',
                      fontWeight: 'bold',
                      color: '#2c3e50'
                    }}>
                      {index + 1}
                    </td>
                    <td style={{ 
                      padding: '15px', 
                      border: '1px solid #eee',
                      fontWeight: 'bold'
                    }}>
                      👤 {student.ismi}
                    </td>
                    <td style={{ 
                      padding: '15px', 
                      textAlign: 'center', 
                      border: '1px solid #eee',
                      color: '#e74c3c',
                      fontWeight: 'bold'
                    }}>
                      {student.yoshi} yosh
                    </td>
                    <td style={{ 
                      padding: '15px', 
                      textAlign: 'center', 
                      border: '1px solid #eee'
                    }}>
                      <div style={{
                        display: 'inline-block',
                        backgroundColor: student.ball >= 90 ? '#2ecc71' : student.ball >= 80 ? '#f39c12' : '#e74c3c',
                        color: 'white',
                        padding: '5px 15px',
                        borderRadius: '20px',
                        fontWeight: 'bold',
                        fontSize: '14px'
                      }}>
                        {student.ball} ball
                      </div>
                    </td>
                    <td style={{ 
                      padding: '15px', 
                      textAlign: 'center', 
                      border: '1px solid #eee'
                    }}>
                      {student.ball >= 90 ? '✅ A\'lo' : student.ball >= 80 ? '👍 Yaxshi' : '⚠️ Qoniqarli'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Kartochka shaklida */}
          <div>
            <h4 style={{ color: '#2c3e50', marginBottom: '20px' }}>🎓 O'quvchilar (Kartochka ko'rinishida):</h4>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
              gap: '20px' 
            }}>
              {students.map((student) => (
                <div 
                  key={student.id}
                  style={{
                    backgroundColor: 'white',
                    padding: '20px',
                    borderRadius: '12px',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.08)',
                    borderTop: '4px solid #3498db',
                    transition: 'transform 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                    <div style={{
                      backgroundColor: '#3498db',
                      color: 'white',
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '20px',
                      fontWeight: 'bold',
                      marginRight: '15px'
                    }}>
                      {student.ismi.charAt(0)}
                    </div>
                    <div>
                      <h4 style={{ margin: '0 0 5px 0', color: '#2c3e50' }}>{student.ismi}</h4>
                      <p style={{ margin: 0, color: '#7f8c8d', fontSize: '14px' }}>ID: {student.id}</p>
                    </div>
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    backgroundColor: '#f8f9fa',
                    padding: '15px',
                    borderRadius: '8px',
                    marginTop: '15px'
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: '#7f8c8d', fontSize: '12px' }}>Yoshi</div>
                      <div style={{ color: '#e74c3c', fontSize: '20px', fontWeight: 'bold' }}>{student.yoshi}</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: '#7f8c8d', fontSize: '12px' }}>Bali</div>
                      <div style={{ 
                        color: student.ball >= 90 ? '#2ecc71' : student.ball >= 80 ? '#f39c12' : '#e74c3c', 
                        fontSize: '20px', 
                        fontWeight: 'bold' 
                      }}>
                        {student.ball}
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: '#7f8c8d', fontSize: '12px' }}>Holati</div>
                      <div style={{ 
                        backgroundColor: student.ball >= 90 ? '#d5f4e6' : student.ball >= 80 ? '#fef5e7' : '#fdeaea',
                        color: student.ball >= 90 ? '#27ae60' : student.ball >= 80 ? '#f39c12' : '#e74c3c',
                        padding: '5px 10px',
                        borderRadius: '15px',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        {student.ball >= 90 ? 'A\'lo' : student.ball >= 80 ? 'Yaxshi' : 'Qoniqarli'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Umumiy statistika */}
        <div style={{
          backgroundColor: '#2c3e50',
          color: 'white',
          padding: '20px',
          borderRadius: '12px',
          marginTop: '30px',
          display: 'flex',
          justifyContent: 'space-around',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>10</div>
            <div style={{ fontSize: '14px', opacity: 0.8 }}>Amaliy Ish</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{items.length}</div>
            <div style={{ fontSize: '14px', opacity: 0.8 }}>Qolgan Elementlar</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{inputValue.length}</div>
            <div style={{ fontSize: '14px', opacity: 0.8 }}>Kiritilgan Belgilar</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{students.length}</div>
            <div style={{ fontSize: '14px', opacity: 0.8 }}>O'quvchilar</div>
          </div>
        </div>
        
      </div>
      
      <Footer />
    </div>
  );
}

export default App;