import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Paste from './components/Paste'
import ViewPaste from './components/ViewPaste'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navbar />,
    children: [
      { index: true, element: <Home /> },
      { path: 'pastes', element: <Paste /> },
      { path: 'pastes/:id', element: <ViewPaste /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
