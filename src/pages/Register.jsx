import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

const Register = () => {
    const [form, setForm] = useState({
        tipoDoc: "CC",
        nroDoc: "",
        nombre: "",
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await api.post("/Auth/registrar", {
                tipoDoc: form.tipoDoc,
                nroDoc: form.nroDoc,
                nombre: form.nombre,
                email: form.email,
                password: form.password,
                roles: [1],
            });
            setSuccess("Usuario registrado correctamente");
            setTimeout(() => navigate("/login"), 1500);
        } catch (err) {
            setError(err.response?.data?.msj || "Error al registrar");
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card" style={{ maxWidth: "440px", width: "100%" }}>
                <div className="auth-card-header">
                    <h3>❧ Crear Cuenta ❧</h3>
                    <small>Únase a nuestra distinguida clientela</small>
                </div>
                <div className="auth-card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    {success && <div className="alert alert-success">{success}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Tipo de documento</label>
                            <input
                                type="text"
                                name="tipoDoc"
                                className="form-control"
                                value={form.tipoDoc}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Número de documento</label>
                            <input
                                type="text"
                                name="nroDoc"
                                className="form-control"
                                value={form.nroDoc}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Nombre</label>
                            <input
                                type="text"
                                name="nombre"
                                className="form-control"
                                value={form.nombre}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Contraseña</label>
                            <input
                                type="password"
                                name="password"
                                className="form-control"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-100">
                            Registrarme
                        </button>
                    </form>
                    <p className="text-center mt-3 mb-0">
                        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;