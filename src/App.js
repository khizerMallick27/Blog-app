import Navbar from './Navbar';
import Home from './Home';
import Outputting from './Outputting';
import Create from './Create';
import BlogDetails from './BlogDetails';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NotFound from './NotFound';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="content">
          <Routes>
            <Route 
              path="/" 
              element={<><Home /><Outputting /></>} 
            />
            <Route 
              path="/create" 
              element={<Create />} 
            />
            <Route 
              path="/blogs/:id" 
              element={<BlogDetails />} 
            />
            <Route 
              path='*'
              element={<NotFound/>}
              />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
