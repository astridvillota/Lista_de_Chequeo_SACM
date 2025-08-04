import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import LoginForm from './components/LoginForm';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <LoginForm />
  </BrowserRouter>
);