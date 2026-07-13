import { Route, Routes } from 'react-router-dom';
import Navber from './components/Navber';
import Home from './components/Home';
import Carts from './components/Carts';

const App = () => {
  return (
    <div>
      <Navber />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/carts" element={<Carts />} />
      </Routes>
    </div>
  );
};

export default App;
