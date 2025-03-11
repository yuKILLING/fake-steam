import Header from "./components/header";
import Navbar from "./components/nav-bar";
import LoginForm from "./components/login";
import Footer from "./components/footer";

export default function App() {
  return (
    <>
      <div className="w-[900px] m-auto flex flex-col pt-1">
        <Header />
        <Navbar />
      </div>
      <LoginForm />
      <Footer />
    </>
  );
}
