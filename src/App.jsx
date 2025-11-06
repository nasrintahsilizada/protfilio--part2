// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import './App.css';
import { useState } from 'react';
import ContactForm from './assets/component/contactForm';
import FeedbackWall from './assets/component/feedBackWall';
import Footer from './assets/component/footer';
import LiveUpdates from './assets/component/liveUpdates';
import ProjectsSection from './assets/component/projectsSection';
import ScrollProgressBar from './assets/component/scorllProgressBar';
import Header from './assets/component/header';









// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }


  // @returns {JSX.Element} 
 
function App() {
  const [theme, setTheme] = useState('light');

  return (
    <div className={`app ${theme}`} style={{ minHeight: '100vh' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '1rem' }}>
        <span style={{ marginRight: '0.5rem' }}>Theme</span>
        <select
          value={theme}
          onChange={e => setTheme(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: '10px', border: '2px solid #222', fontSize: '1rem' }}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="ocean">Ocean</option>
        </select>
      </div>
      <Header />
      <main>
        <ContactForm />
        <FeedbackWall />
        <LiveUpdates />
        <ProjectsSection />
        <LiveUpdates />
        <ScrollProgressBar />
      </main>
      <Footer />
    </div>
  );
}

















export default App
