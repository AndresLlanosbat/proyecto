import logo from './logo.svg';
import './App.css';
import { Primercomponente } from './components/Primercomponente';
import { Segundocomponente } from './components/Segundocomponente';



function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Bienvenido a nuestra plataforma digital, un espacio creado para ofrecerte una experiencia moderna, rápida y fácil de usar. Aquí encontrarás información organizada, servicios accesibles y herramientas pensadas para ayudarte a resolver tus necesidades de manera eficiente. Nuestro objetivo es brindarte calidad, confianza y comodidad en cada visita, combinando tecnología y diseño para ofrecerte lo mejor.
        </p>

           <Primercomponente />
            <Primercomponente />
             <Primercomponente />
        <hr />
      <Segundocomponente />
       <Primercomponente />

    
      
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
