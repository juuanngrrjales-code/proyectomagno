import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
    crearProducto,
    editarProducto,
    obtenerProducto,
} from "../services/productoService";

const ProductoForm = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navigate = useNavigate();

    const [form, setForm] = useState({
        idCategoria: 1,
        nombre: "",
        precio: "",
        stock: "",
        estado: true,
    });
    const [error, setError] = useState("");

    useEffect(() => {
        if (esEdicion) {
            obtenerProducto(id).then((res) => {
                const p = res.data.response;
                setForm({
                    idCategoria: p.idCategoria ?? 1,
                    nombre: p.nombre ?? "",
                    precio: p.precio ?? "",
                    stock: p.stock ?? "",
                    estado: p.estado ?? true,
                });
            });
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        const payload = {
            idCategoria: Number(form.idCategoria),
            nombre: form.nombre,
            precio: Number(form.precio),
            stock: Number(form.stock),
            estado: form.estado,
        };
        try {
            if (esEdicion) {
                await editarProducto(id, payload);
            } else {
                await crearProducto(payload);
            }
            navigate("/productos");
        } catch {
            setError("Error al guardar el producto");
        }
    };

    return (
        <>
            <Navbar />
            <div className="container mt-4" style={{ maxWidth: "500px" }}>
                <div className="form-card">
                    <h2 className="page-title mb-3">
                        {esEdicion ? "Editar Producto" : "Nuevo Producto"}
                    </h2>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">ID Categoría</label>
                            <input
                                type="number"
                                name="idCategoria"
                                className="form-control"
                                value={form.idCategoria}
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
                            <label className="form-label">Precio</label>
                            <input
                                type="number"
                                name="precio"
                                className="form-control"
                                value={form.precio}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Stock</label>
                            <input
                                type="number"
                                name="stock"
                                className="form-control"
                                value={form.stock}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-check mb-3">
                            <input
                                type="checkbox"
                                name="estado"
                                className="form-check-input"
                                checked={form.estado}
                                onChange={handleChange}
                            />
                            <label className="form-check-label">Activo</label>
                        </div>
                        <button type="submit" className="btn btn-primary">
                            Guardar
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default ProductoForm;