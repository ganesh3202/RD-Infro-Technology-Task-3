import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Roadmap from './pages/Roadmap';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import MyLearning from './pages/MyLearning';
import Quiz from './pages/Quiz';
import Practice from './pages/Practice';
import Projects from './pages/Projects';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';

function App() {
  const [streak, setStreak] = useState(3); // Mock user starting streak
  const [badgesCount, setBadgesCount] = useState(0);

  useEffect(() => {
    // Check if learning streak exists, else set default 3
    const savedStreak = localStorage.getItem('jv_streak');
    if (!savedStreak) {
      localStorage.setItem('jv_streak', '3');
    } else {
      setStreak(parseInt(savedStreak, 10));
    }
  }, []);

  const updateBadgesCount = (count) => {
    setBadgesCount(count);
  };

  return (
    <Router>
      <div className="app-container">
        {/* Responsive Navbar */}
        <Navbar streak={streak} badgesCount={badgesCount} />

        {/* Route Pages Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route 
              path="/my-learning" 
              element={<MyLearning streak={streak} updateBadgesCount={updateBadgesCount} />} 
            />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/quiz/:courseId" element={<Quiz />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/profile" element={<Profile streak={streak} />} />
          </Routes>
        </main>

        {/* Footer component */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
