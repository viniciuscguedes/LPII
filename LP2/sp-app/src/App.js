import React from 'react';
import 'bootswatch/dist/flatly/bootstrap.css';
import 'toastr/build/toastr.min';
import 'toastr/build/toastr.css';
import './custom.css'; 

import Navbar from './components/navbar.js';
import Rotas from './rotas.js';
import './auth'; // Registra interceptors do axios (JWT + redirect 401/403)

class App extends React.Component {
  render() {
    return (
      <div className='container'>
        <Rotas />
      </div>
    );
  }
}

export default App;