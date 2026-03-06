import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import News from "../componentns/News";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../componentns/Login";
import Register from "../componentns/Register";
import NewsDetails from "../Layouts/NewsDetails";
import PrivateRouter from "../context/PrivateRouter";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        path: "/category/:id",
        element: <News></News>,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
  {
    path: "/newDetails/:id",
    element: (
      <PrivateRouter>
        <NewsDetails></NewsDetails>
      </PrivateRouter>
    ),
    loader: () => fetch("/news.json"),
  },
]);

export default router;
