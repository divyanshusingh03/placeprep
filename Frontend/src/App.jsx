import { Routes, Route } from 'react-router-dom'
import Login from "./pages/auth/Login";
import Signup from './pages/auth/Signup';

const App = () => {
    return (
        <div>
            <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/signup' element={<Signup />} />
            </Routes>
        </div>
    );
};

export default App;