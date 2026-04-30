import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Plus, Code2, Copy, Terminal, Search, LayoutGrid, Clock, Settings, Layers3, Zap } from 'lucide-react';
import './App.css';

function App() {
  const [snippets, setSnippets] = useState([]);
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => { fetchSnippets(); }, []);

  const fetchSnippets = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/snippets');
      setSnippets(res.data);
    } catch (err) { console.error("Could not fetch", err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/snippets', { title, code, language });
    setTitle(''); setCode(''); fetchSnippets();
  };

  // Search logic: අකුරු ගැලපෙන ඒවා විතරක් පෙරා ගැනීම
  const filteredSnippets = snippets.filter((s) => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.language.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const languages = [
    "javascript", "html", "css", "php", "python", 
    "sql", "java", "typescript", "git", "json"
  ];

  return (
    <div className="app-layout">
      
      {/* SIDEBAR AREA */}
      <aside className="sidebar">
        <div className="logo">
          <Terminal size={30} color="#0ea5e9" />
          DEV<span>VAULT</span>
        </div>
        
        <nav className="nav-menu">
          <div className="nav-item active"><LayoutGrid size={18} /> Dashboard</div>
          <div className="nav-item"><Layers3 size={18} /> My Collections</div>
          <div className="nav-item"><Clock size={18} /> Recent</div>
          <div className="nav-item"><Settings size={18} /> Settings</div>
        </nav>
        
        <div style={{marginTop: 'auto', textAlign:'center', opacity: 0.1}}>
           <Zap size={100} color="white" />
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="main-wrapper">
        <header className="header">
          <div className="welcome-msg">
            <h1>Master Dashboard</h1>
            <p>Welcome back! Managing {snippets.length} snippets.</p>
          </div>
          <div className="search-box">
            <Search size={18} color="#9ca3af" />
            <input 
              placeholder="Search by title or language..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </header>

        <main className="main-area">
          {filteredSnippets.length === 0 ? (
            <div className="snippet-card" style={{padding: '50px', textAlign: 'center', color: '#6b7280'}}>
              <Code2 size={40} style={{marginBottom: '20px'}} />
              <h3>No Snippets Found</h3>
              <p>Try a different search term or add a new one.</p>
            </div>
          ) : (
            filteredSnippets.map((s) => (
              <div key={s._id} className="snippet-card">
                <div className="card-top">
                  <div className="card-top-title">
                    <Zap size={18} color="#0ea5e9" />
                    <span>{s.title}</span>
                    <span className="lang-badge">{s.language}</span>
                  </div>
                  <Copy 
                    size={18} 
                    style={{cursor:'pointer', color:'#ffffff'}}
                    onClick={() => {
                      navigator.clipboard.writeText(s.code);
                      alert("Code copied!");
                    }} 
                  />
                </div>
                <SyntaxHighlighter 
                  language={s.language} 
                  style={dracula} 
                  customStyle={{
                    margin: 0, 
                    padding: '25px', 
                    background: '#111827',
                    fontSize: '13px',
                    lineHeight: '1.7'
                  }}
                >
                  {s.code}
                </SyntaxHighlighter>
              </div>
            ))
          )}
        </main>
      </div>

      {/* RIGHT FORM BAR */}
      <aside className="info-bar">
        <div className="form-container">
          <h2 style={{fontSize: '18px', fontWeight: 800, marginBottom: '20px', color: 'white'}}>
             <Plus size={18} /> NEW SNIPPET
          </h2>
          <form onSubmit={handleSubmit}>
            <input 
              className="input-box"
              value={title} 
              onChange={(e)=>setTitle(e.target.value)} 
              placeholder="Descriptive Title..." 
              required 
            />
            <select 
              className="input-box"
              value={language} 
              onChange={(e)=>setLanguage(e.target.value)}
            >
              {languages.map(lang => (
                <option key={lang} value={lang}>{lang.toUpperCase()}</option>
              ))}
            </select>
            <textarea 
              className="input-box"
              style={{height: '180px', resize: 'none'}}
              value={code} 
              onChange={(e)=>setCode(e.target.value)} 
              placeholder="Paste code snippets here..." 
              required 
            />
            <button type="submit" className="btn-save">SECURE IN VAULT</button>
          </form>
        </div>

        <div className="form-container" style={{marginTop: '20px', opacity: 0.8}}>
            <Layers3 size={24} color="#0ea5e9" style={{marginBottom:'15px'}} />
            <h4 style={{margin: '0 0 10px', color:'white'}}>Quick Help</h4>
            <p style={{fontSize: '13px', color: '#94a3b8', lineHeight: '1.5'}}>
              Search by typing the language or title in the top search bar. Use Git commands to track your progress!
            </p>
        </div>
      </aside>
    </div>
  );
}

export default App;