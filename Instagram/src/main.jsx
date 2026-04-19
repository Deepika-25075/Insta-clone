import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import Profile from './profile.jsx'
import Feed from './Feed.jsx'
import Post from './post.jsx'
import Sidebar from './sidebar.jsx'
import Story from './story.jsx'
import Suggest from './Sugges.jsx'
import ViewStory from './viewstory.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/profile',
    element: <Profile />,
  },
  {
    path: '/feed',
    element: <Feed />,
  },
  {
    path: '/post',
    element: <Post />,
  },
  {
    path: '/sidebar',
    element: <Sidebar />,
  },
  {
    path: '/story',
    element: <Story />,
  },
  {
    path: '/suggest',
    element: <Suggest />,
  },
  {
    path: '/viewstory',
    element: <ViewStory />,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)