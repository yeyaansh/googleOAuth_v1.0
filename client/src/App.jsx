import "./App.css";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router";
import AuthLayout from "./layouts/auth/authlayout";
import HomePage from "./pages/homepage";
import PageNotFound from "./pages/errorpage/pageNotFound";
import GoogleOAuthWrapper from "./utils/googleAuth/googleOAuthWrapper";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      Component: HomePage,
    },

    {
      path: "/auth",
      Component: AuthLayout,
      children: [
        {
          index: true,
          element: <Navigate to="login" replace />,
        },
        {
          path: "login",
          Component: GoogleOAuthWrapper,
        },
      ],
    },

    {
      path: "*",
      Component: PageNotFound,
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
