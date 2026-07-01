import { NavLink } from "react-router-dom";

function Navbar() {
  const style = ({ isActive }) =>
    isActive ? "text-yellow-300" : "text-white";

  return (
    <nav className="bg-blue-700 p-4 flex justify-between">
      <h1 className="text-white font-bold">Notary System</h1>

      <div className="space-x-4">
        <NavLink to="/" className={style}>Home</NavLink>
        <NavLink to="/clients" className={style}>Clients</NavLink>
        <NavLink to="/documents" className={style}>Documents</NavLink>
        <NavLink to="/services" className={style}>Services</NavLink>
        <NavLink to="/about" className={style}>About</NavLink>
        <NavLink to="/login" className={style}>Login</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;