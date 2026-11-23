import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import AboutDoc from "./Sections/AboutDoc.jsx"
import "./main.css"

export default function App() {
  return (
    <>
      <Navbar />
      <Header/>
      <AboutDoc/>
    </>
  );
}
