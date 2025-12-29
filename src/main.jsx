import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Requests from './pages/requests/Requests.jsx';
import RequestsEdit from './pages/requests-edit/RequestsEdit.jsx';
import Home from './pages/home/Home.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
     children: [
      {
        index: true,
        element: <Home/>
      },
      {
        path: "requests",
        element: <Requests />,
      },
       {
        path: "requests/new",
        element: <RequestsEdit />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
