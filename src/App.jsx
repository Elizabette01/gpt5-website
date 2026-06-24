import { Footer, Blog, Features, Possibility, WhatGPT5, Header } from './container';
import { CTA, Brand, NavBar } from './components';
import './App.css';

const App = () => (
  <div className="App">
    <div className="gradient__bg">
      <NavBar />
      <Header />
    </div>
    <Brand />
    <WhatGPT5 />
    <Features />
    <Possibility />
    <CTA />
    <Blog />
    <Footer />
  </div>
);

export default App;
