import logo from '../assets/image/sponsor-logo.png';
import { TodoApp } from '../components/TodoApp';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
      </header>
      <section>
        <TodoApp />
      </section>
    </div>
  );
}

export default App;
