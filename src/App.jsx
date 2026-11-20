import Header from "./components/Header";
import Navbar from "./components/Navbar";
import AboutDoc from "./components/Sections/AboutDoc"
import "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css"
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
