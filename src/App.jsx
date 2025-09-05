import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import CoreScience from './pages/CoreScience.jsx';
import InteractiveQnA from './pages/InteractiveQnA.jsx';
import OnlineShow from './pages/OnlineShow.jsx';
import ImageDetail from './pages/ImageDetail.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/science" element={<CoreScience />} />
          <Route path="/qna" element={<InteractiveQnA />} />
          <Route path="/online" element={<OnlineShow />} />
          <Route path="/image/:imageId" element={<ImageDetail />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}


