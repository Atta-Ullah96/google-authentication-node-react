import {RouterProvider,createBrowserRouter} from 'react-router-dom';
import Home from './pages/home';
import MainLayout from './pages/mainLayout';
import Login from './pages/login';
import Register from './pages/register';
import Admin from './admin';


const App = () => {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <MainLayout user={null} onLogout={() => {}} />, // Replace
      children: [
        {
          index:true ,
          path:"/",
          element:<Home />
        },
        {
          path:"/login",
          element:<Login />
        },
        {
          path:"/register",
          element:<Register />
        },
        {
          path:"/admin",
          element:<Admin />
        }
      ]
    }
  ]);
  return <RouterProvider router={router} />
}

export default App