import { Link } from "react-router-dom";

import useAuth from "../hooks/useAuth";

const Navbar = () => {

  const {
    user,
    logout
  } = useAuth();

  return (
    <nav className="navbar">

      <Link to="/dashboard">
        SecureBank
      </Link>

      <div>

        <span>
          {user?.name}
        </span>

        <button
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
};

export default Navbar;