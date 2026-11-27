import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import AboutDoc from "./components/AboutDoc.jsx"
import "./main.css"
import Chat from "./components/Chat.jsx";
import Testimonials from "./components/Testimonials.jsx"
import Documentation from "./components/Documentation.jsx"
import Footer from "./components/Footer.jsx"

export default function App() {
  return (
    <>
      <Navbar />
      <Header/>
      <AboutDoc/>
      <Chat/>
      <Testimonials/>
      <Documentation/>
      <Footer/>
    </>
  );
}
