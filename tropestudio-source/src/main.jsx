import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import {prepareBrowserVoice} from './browser-setup.js';
import './style.css';
class Boundary extends React.Component {
  constructor(p){super(p);this.state={error:null};}
  static getDerivedStateFromError(error){return {error};}
  render(){return this.state.error?<main className="error-page"><h1>Something interrupted your study.</h1><p>{this.state.error.message}</p><button onClick={()=>location.reload()}>Reload TropeStudio</button></main>:this.props.children;}
}
prepareBrowserVoice().finally(() => createRoot(document.getElementById('root')).render(<Boundary><App/></Boundary>));
