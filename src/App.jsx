import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Home from './features/Home/Home';

import './index.css';


import Feed from './features/Feed/Feed';
import Layout from './components/layout/layout';
import Notifications from './features/Notifications/Notifications';
import Pathprotection from './components/Pathprotection';
import Profile from './features/Profile/Profile';
import Postdetails from './features/post/postdetails';

import Mypost from './features/post/mypost';
import ChangePassword from './features/seting/change';



const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "feed", element:
          <Pathprotection><Feed /></Pathprotection>
      },
      {
        path: "notifications", element:
          <Pathprotection>
            <Notifications />
          </Pathprotection>


      },
      {
        path: "profile/:id", element:
          <Pathprotection>
            <Profile />
          </Pathprotection>


      },

      {
        path: "postdetails/:id", element:
          <Pathprotection>
            <Postdetails />
          </Pathprotection>


      },
      {
        path: "settings", element:
          <Pathprotection>
            <ChangePassword></ChangePassword>
          </Pathprotection>


      },
      {
        path: "mypost", element:
          <Pathprotection>
            <Mypost id={JSON.parse(localStorage.getItem("UserData"))._id} />
          </Pathprotection>


      }
      
    ]
  },
]);

export default function App() {

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <RouterProvider router={router} />
    </>
  );
}