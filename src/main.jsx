import  createContext from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { VideoProvider } from './context/videoContext.jsx'

createContext.createRoot(document.getElementById('root')).render(
  <VideoProvider>
    <App />
  </VideoProvider>
);
  
