import React, { useState } from 'react';
import axios from 'axios';

const API = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
//axios.post(`${API}/api/shorten`, { longUrl });
export default function App() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setShortUrl('');
    if (!longUrl.trim()) {
      setError('Please enter a valid URL');
      return;
    }
    try {
      setLoading(true);
      const res = await axios.post(`${API}/api/shorten`, { longUrl });
      setShortUrl(res.data.shortUrl);
    } catch (err) {
      setError('Failed to shorten the URL. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!shortUrl) return;
    try {
      await navigator.clipboard.writeText(shortUrl);
      // small non-blocking confirmation — you can replace with a toast
      alert('Copied to clipboard');
    } catch {
      alert('Copy failed — please copy manually');
    }
  };

  const styles = `/* The CSS for the component.
   * Note: this string is injected into a <style> tag so it stays valid JS
   */
  :root {
    --bg: #f5f8ff;
    --card: #ffffff;
    --primary: #007bff;
    --muted: #666;
    --danger: #e03e3e;
  }
  *{box-sizing:border-box}
  html,body,#root{height:100%}
  body{margin:0;background:var(--bg);font-family:Inter, Roboto, Arial, sans-serif}
  .container{max-width:540px;margin:48px auto;padding:24px;background:var(--card);border-radius:12px;box-shadow:0 6px 18px rgba(20,30,60,0.08);text-align:center}
  .title{margin:0 0 8px 0;font-size:24px;color:#111827}
  .subtitle{margin:0 0 18px 0;color:var(--muted);font-size:14px}
  .form{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
  .input{flex:1 1 100%;padding:12px 14px;font-size:15px;border:1px solid #e6e9ef;border-radius:8px;outline:none}
  .input:focus{box-shadow:0 0 0 4px rgba(0,123,255,0.08);border-color:var(--primary)}
  .button{padding:12px 18px;min-width:120px;border-radius:8px;border:none;background:var(--primary);color:white;font-weight:600;cursor:pointer}
  .button:disabled{opacity:0.6;cursor:not-allowed}
  .error{color:var(--danger);margin-top:12px}
  .result{margin-top:18px;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap}
  .short-link{font-weight:600;color:var(--primary);text-decoration:none}
  .copy-btn{padding:8px 12px;border-radius:6px;border:1px solid #ddd;background:#fafafa;cursor:pointer}
  @media (max-width:540px){.form{flex-direction:column;align-items:stretch}.button{width:100%}}
  `;

  return (
    <>
      <style>{styles}</style>
      <div className="container">
        <h1 className="title">URL Shortener</h1>
        <p className="subtitle">Paste a long URL and get a short link — quick and simple.</p>

        <form onSubmit={handleSubmit} className="form">
          <input
            className="input"
            type="url"
            placeholder="Enter long URL (https://...)"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            required
          />

          <button type="submit" className="button" disabled={loading}>
            {loading ? 'Shortening...' : 'Shorten'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {shortUrl && (
          <div className="result">
            <a className="short-link" href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a>
            <button className="copy-btn" onClick={handleCopy}>Copy</button>
          </div>
        )}
      </div>
    </>
  );
}
