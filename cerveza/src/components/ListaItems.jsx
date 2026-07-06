import React from 'react';

const ListaItems = ({ items, onEdit, onDelete }) => {
  
  const renderImage = (item) => {
    if (!item.foto) return 'https://via.placeholder.com/240';
    return `data:${item.mimeType};base64,${item.foto}`;
  };

  return (
    <div className="items-grid">
      {items && items.length === 0 ? (
        <p style={{ color: '#cbd5e1', textAlign: 'center', gridColumn: '1/-1', padding: '20px' }}>
          No hay cervezas registradas en el inventario.
        </p>
      ) : (
        items.map((item) => {
          return (
            <div key={item.id || item.codigo} className="card-item">
              <div className="card-image-container">
                <img 
                  src={renderImage(item)} 
                  alt={item.nombre} 
                  className="card-image" 
                />
              </div>
              
              <div className="card-content">
                <h4 className="card-title">{item.nombre}</h4>
                <p className="card-subtitle">{item.estilo}</p>
                
                <div className="card-actions">
                  <button 
                    className="btn-edit" 
                    type="button" 
                    onClick={() => onEdit(item)}
                  >
                    Editar
                  </button>
                  
                  <button 
                    className="btn-delete" 
                    type="button" 
                
                    onClick={() => {
                      if(item.id) {
                        onDelete(item.id);
                      } else {
                        console.error("El elemento no tiene un ID válido:", item);
                      }
                    }}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default ListaItems;