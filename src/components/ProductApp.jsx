import React, { useState, useEffect } from 'react';
import stickerImg from '../imagenes/Comms img/Sticker.jpg';
import ocImg from '../imagenes/Comms img/character desing.jpg';
import arteImg from '../imagenes/Comms img/dibujo completo.jpg';
import comicImg from '../imagenes/Comms img/comic.jpg';

const initialProductsData = [
  {
    id: 1,
    nombre: 'Sticker',
    precio: 1.49,
    imagen: stickerImg,
    descripcion: 'Sticker artístico',
  },
  {
    id: 2,
    nombre: 'OC',
    precio: 10.79,
    imagen: ocImg,
    descripcion: 'Original Character',
  },
  {
    id: 3,
    nombre: 'Arte',
    precio: 7.49,
    imagen: arteImg,
    descripcion: 'Dibujo completo',
  },
  {
    id: 4,
    nombre: 'Comic Page',
    precio: 20.49,
    imagen: comicImg,
    descripcion: 'Página de cómic',
  },
];

const ProductApp = () => {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    const cargarProductos = () =>
      new Promise((resolve) => {
        setTimeout(() => {
          resolve(initialProductsData);
        }, 500);
      });

    cargarProductos().then((data) => setProductos(data));
  }, []);

  useEffect(() => {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
      setCarrito(JSON.parse(carritoGuardado));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (id) => {
    setCarrito((prevCarrito) => {
      const existe = prevCarrito.find((item) => item.id === id);
      if (existe) {
        return prevCarrito.map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      } else {
        const producto = productos.find((p) => p.id === id);
        if (!producto) return prevCarrito;
        return [...prevCarrito, { ...producto, cantidad: 1 }];
      }
    });
  };

  const cambiarCantidad = (id, cambio) => {
    setCarrito((prevCarrito) => {
      return prevCarrito
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + cambio } : item
        )
        .filter((item) => item.cantidad > 0);
    });
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prevCarrito) => prevCarrito.filter((item) => item.id !== id));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  return (
    <div>
      <h2 className="text-center" style={{ marginBottom: '20px' }}>
        Productos disponibles
      </h2>
      <div className="market-list market-font">
        {productos.map((producto) => (
          <div key={producto.id} className="market-item">
            <img
              src={producto.imagen}
              alt={producto.nombre}
              style={{ width: '100%', height: '50vh', objectFit: 'cover' }}
            />
            <div className="price-tag">
              {producto.nombre} ${producto.precio.toFixed(2)}
            </div>
            <button
              className="btn btn-success agregar-carrito"
              onClick={() => agregarAlCarrito(producto.id)}
              style={{ marginTop: '10px', width: '90%', fontWeight: 'bold' }}
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>

      <div
        className="carrito-contenedor"
        style={{ marginTop: '30px', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}
      >
        <h2>Carrito de Compras</h2>
        <div className="carrito-items" style={{ maxHeight: '300px', overflowY: 'auto' }}>
          {carrito.length === 0 ? (
            <p>El carrito está vacío.</p>
          ) : (
            carrito.map((item) => (
              <div key={item.id} className="carrito-item">
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  className="carrito-item-img"
                  style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px', marginRight: '10px' }}
                />
                <div className="carrito-item-info" style={{ flexGrow: 1 }}>
                  <div className="carrito-item-nombre" style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                    {item.nombre}
                  </div>
                  <div className="carrito-item-cantidad" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <button
                      className="btn-disminuir"
                      onClick={() => cambiarCantidad(item.id, -1)}
                      style={{
                        backgroundColor: '#2ecc71',
                        border: 'none',
                        color: 'white',
                        padding: '2px 8px',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        fontWeight: 'bold',
                      }}
                    >
                      -
                    </button>
                    <span>{item.cantidad}</span>
                    <button
                      className="btn-aumentar"
                      onClick={() => cambiarCantidad(item.id, 1)}
                      style={{
                        backgroundColor: '#2ecc71',
                        border: 'none',
                        color: 'white',
                        padding: '2px 8px',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        fontWeight: 'bold',
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div
                  className="carrito-item-precio"
                  style={{ fontWeight: 'bold', marginLeft: '15px', minWidth: '70px', textAlign: 'right' }}
                >
                  ${ (item.precio * item.cantidad).toFixed(2) }
                </div>
                <button
                  className="btn btn-danger btn-eliminar"
                  onClick={() => eliminarDelCarrito(item.id)}
                  style={{ marginLeft: '10px' }}
                >
                  X
                </button>
              </div>
            ))
          )}
        </div>
        <div className="carrito-total" style={{ fontSize: '1.5rem', fontWeight: 'bold', textAlign: 'right', marginTop: '10px' }}>
          Total: ${total.toFixed(2)}
        </div>
        <button
          id="vaciar-carrito"
          className="btn btn-danger"
          onClick={vaciarCarrito}
          disabled={carrito.length === 0}
          style={{ width: '100%', fontWeight: 'bold', marginTop: '10px' }}
        >
          Vaciar Carrito
        </button>
      </div>
    </div>
  );
};

export default ProductApp;
