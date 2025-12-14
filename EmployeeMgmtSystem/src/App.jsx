import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import "./App.css";
import { ListEmployee } from "./components/ListEmployee";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { AddUpdateEmployee } from "./components/AddUpdateEmployee";

function Layout() {
  return (
    <>
      <Header />
      <div className="container">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <ListEmployee /> },
      { path: "/employees", element: <ListEmployee /> },
      { path: "/add-employee", element: <AddUpdateEmployee /> },
      { path: "/edit-employee/:id", element: <AddUpdateEmployee /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
