import MovieCard from './components/MovieCard'
import './css/App.css';
import Home from './pagges/Home';
import { Routes, Route} from 'react-router-dom';
import Favorites from './pagges/favourites';
import NavBar from './components/Navbar';

function App() {    
  const movieNumber  = 1;  

  return (
    <div> 
      <NavBar />
    <main className='main-content'>
      <Routes> 
        <Route path='/' element={<Home />}></Route>
        <Route path='/favorites' element={<Favorites />}></Route>
      </Routes>
    </main>
    </div>
  );
}




export default App
