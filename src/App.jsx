import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import AboutDoc from "./Sections/AboutDoc.jsx"
import "./main.css"
import Chat from "./components/Chat.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Header/>
      <AboutDoc/>
      <Chat/>
    </>
  );
}
