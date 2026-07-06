import React, { useState, useEffect } from 'react';
import ListaItems from '../components/ListaItems';

const GestionItems = () => {
    const [items, setItems] = useState([]);
    const [nombre, setNombre] = useState('');
    const [estilo, setEstilo] = useState('');
    const [foto, setFoto] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    const API_URL = 'http://localhost:8080/auth/items';
    const token = localStorage.getItem('token');

    const headers = {
        'Authorization': `Bearer ${token}`
    };

    const cargarItems = async () => {
        try {
            const resp = await fetch(API_URL, {
                method: 'GET',
                headers: headers 
            });
            if (resp.ok) {
                const data = await resp.json();
                setItems(data);
            } else {
                console.error("Error del servidor con código:", resp.status);
            }
        } catch (err) {
            console.error("Error cargando los elementos:", err);
        }
    };

    useEffect(() => {
        cargarItems();
    }, []);

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('nombre', nombre);
        formData.append('estilo', estilo);
        if (foto) {
            formData.append('foto', foto);
        }

        try {
            let response;
            if (editMode) {
                response = await fetch(`${API_URL}/${selectedId}`, {
                    method: 'PUT',
                    headers: headers, 
                    body: formData
                });
            } else {
                response = await fetch(API_URL, {
                    method: 'POST',
                    headers: headers, 
                    body: formData
                });
            }

            if (response.ok) {
                console.log("¡Guardado exitoso!");
                resetForm();
                setTimeout(() => {
                    cargarItems();
                }, 200);
            } else {
                let textoError = "Error desconocido";
                try {
                    textoError = await response.text();
                } catch (internalErr) {
                    textoError = response.statusText;
                }
                console.error("Error del servidor:", textoError);
                alert(`Error al guardar: ${response.status} - ${textoError}`);
            }
        } catch (err) {
            console.error("Error en la petición de red:", err);
        }
    };

    const handleEditClick = (item) => {
        setEditMode(true);
        setSelectedId(item.id);
        setNombre(item.nombre);
        setEstilo(item.estilo);
        setFoto(null);
    };

    const handleDeleteClick = async (id) => {
        if (window.confirm("¿Seguro que deseas eliminar este registro?")) {
            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE',
                    headers: headers 
                });
                if (response.ok) {
                    cargarItems();
                } else {
                    console.error("No se pudo eliminar, código de respuesta:", response.status);
                }
            } catch (err) {
                console.error("Error al eliminar:", err);
            }
        }
    };

    const resetForm = () => {
        setNombre('');
        setEstilo('');
        setFoto(null);
        setEditMode(false);
        setSelectedId(null);

        const archivoInput = document.getElementById('input-foto');
        if (archivoInput) {
            archivoInput.value = '';
        }
    };

    return (
        <div className="gestion-container">
            <h2>Gestión del Inventario (Cervezas)</h2>

            <form onSubmit={handleFormSubmit} className="form-gestion">
                <h3>{editMode ? "Editar Cerveza" : "Agregar Nueva Cerveza"}</h3>
                <div className="form-group">
                    <label>Nombre:</label>
                    <input type="text" value={nombre} onChange={e => setNombre(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Estilo / Variedad:</label>
                    <input type="text" value={estilo} onChange={e => setEstilo(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Foto {editMode && "(Opcional)"}:</label>
                    <input
                        id="input-foto"
                        type="file"
                        accept="image/*"
                        onChange={e => setFoto(e.target.files[0])}
                        required={!editMode}
                    />
                </div>
                <div className="form-buttons">
                    <button type="submit" className="btn-submit">
                        {editMode ? "Actualizar" : "Guardar"}
                    </button>
                    {editMode && <button type="button" className="btn-cancel" onClick={resetForm}>Cancelar</button>}
                </div>
            </form>

            <hr />

            <ListaItems
                items={items}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
            />
        </div>
    );
};

export default GestionItems;