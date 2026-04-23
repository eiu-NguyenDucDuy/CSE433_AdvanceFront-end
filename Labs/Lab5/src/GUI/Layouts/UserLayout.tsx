import { Outlet } from "react-router-dom";
import Header from "../Components/Header";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import Breadcrumb from "../Components/Breadcrumb";

export default function UserLayout() {
  return (
    <>
      <Header />
      <Nav />
      <Breadcrumb />

      <main className="container">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
