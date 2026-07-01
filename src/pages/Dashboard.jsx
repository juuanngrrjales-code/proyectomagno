import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
    const { usuario } = useAuth();

    return (
        <>
            <Navbar />
            <div className="container mt-4">
                <div className="welcome-banner">
                    <h2>Bienvenido, {usuario?.nombre}</h2>
                    <div className="mt-2">
                        {usuario?.roles?.map((rol) => (
                            <span key={rol} className="role-badge">{rol}</span>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Dashboard;