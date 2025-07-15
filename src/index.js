import React, { Fragment } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'tachyons';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  <Fragment>
  <div>
    
    <img alt="Liverpool Logo" src="https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Liverpool_FC.svg/1200px-Liverpool_FC.svg.png?100x100"></img>
    </div>
    <App />
    </Fragment>
  </React.StrictMode>
);


