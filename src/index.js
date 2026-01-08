import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Apply theme class fallback for browsers / environments where CSS media
// query isn't taking effect or is overridden by later CSS.
function applyColorSchemeClass() {
  try {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const setClass = () => {
      if (mq.matches) document.documentElement.classList.add('light-mode');
      else document.documentElement.classList.remove('light-mode');
    };
    setClass();
    if (mq.addEventListener) mq.addEventListener('change', setClass);
    else if (mq.addListener) mq.addListener(setClass);
  } catch (e) {
    // ignore — safe fallback
  }
}
applyColorSchemeClass();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
