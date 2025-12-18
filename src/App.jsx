import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Feedbacks from './pages/Feedbacks';
import FeedbackNew from './pages/FeedbackNew';
import FeedbackDetails from './pages/FeedbackDetails';

function App () {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/feedbacks' element={<Feedbacks />} />
          <Route path='/feedbacks/new' element={<FeedbackNew />} />
          <Route path='/feedbacks/:id' element={<FeedbackDetails />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
