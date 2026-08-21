import { createBrowserRouter } from "react-router";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ForgotPassword } from "./pages/ForgotPassword";
import { Products } from "./pages/Products";
import { Notifications } from "./pages/Notifications";
import { Cart } from "./pages/Cart";
import { Profile } from "./pages/Profile";
import { EditProfile } from "./pages/EditProfile";
import { Settings } from "./pages/Settings";
import { Search } from "./pages/Search";
import { Admin } from "./pages/Admin";
import { ProtectedRoute } from "./context/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/forgot-password",
    Component: ForgotPassword,
  },
  {
    path: "/products",
    Component: Products,
  },
  {
    path: "/search",
    Component: Search,
  },
  {
    path: "/notifications",
    Component: Notifications,
  },
  {
    path: "/cart",
    Component: Cart,
  },
  {
    path: "/profile",
    Component: Profile,
  },
  {
    path: "/edit-profile",
    Component: EditProfile,
  },
  {
    path: "/settings",
    Component: Settings,
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <Admin />
      </ProtectedRoute>
    ),
  },
]);
