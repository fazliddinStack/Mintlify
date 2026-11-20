import logo from "../assets/fullicon.svg";

export default function Navbar() {
  return (
    <div className="navbar">
      <a href="#"><img src={logo} alt="Logo" /></a>
      <div className="links">
         <ul>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">Customers</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Enterprise</a></li>
         </ul>
      </div>
      <div className="sign">
         <a href="#">Sign in</a>
      </div>
    </div>
  );
}