import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { usuario, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark app-navbar px-3">
            <Link className="navbar-brand" to="/dashboard">❦ Mi Tienda</Link>
            <div className="collapse navbar-collapse">
                <ul className="navbar-nav me-auto">
                    <li className="nav-item">
                        <Link className="nav-link" to="/dashboard">Dashboard</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/productos">Productos</Link>
                    </li>
                </ul>
                {usuario && (
                    <div className="d-flex align-items-center">
                        <span className="text-white me-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                            Hola, {usuario.nombre}
                        </span>
                        <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                            Cerrar sesión
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;