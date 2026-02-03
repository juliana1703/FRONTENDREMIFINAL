import "./Sidebar.css";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaBox,
  FaClipboardList,
  FaReceipt,
  FaUsers,
  FaTruck,
  FaCreditCard,
  FaChevronDown,
  FaFolderOpen,
} from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Sidebar() {
  const [open, setOpen] = useState("");

  const toggleMenu = (menu) => {
    setOpen(open === menu ? "" : menu);
  };

  return (
    <div
      className="d-flex flex-column p-3 text-white"
      style={{
        width: "260px",
        height: "100vh",
        background: "#1fb601",
      }}
    >
      {/* LOGO */}
      <div className="mb-4 text-center">
        <Link
          to="/admin/productos"
          className="d-flex flex-column align-items-center text-white text-decoration-none"
        >
          <span className="fs-3 fw-bold" style={{ letterSpacing: "1px" }}>
            REMI
          </span>
          <small style={{ fontSize: "0.8rem", opacity: 0.8 }}>
            Recibos y Manejo de Inventario
          </small>
        </Link>
      </div>

      <hr style={{ borderColor: "rgba(255,255,255,0.2)" }} />

      <ul className="nav nav-pills flex-column mb-auto">
        {/* INICIO */}
        <li className="nav-item">
          <Link to="/admin/productos" className="nav-link text-white">
            <FaHome className="me-2" /> Inicio
          </Link>
        </li>

        {/* USUARIOS */}
        <li className="nav-item">
          <div
            className="nav-link text-white d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => toggleMenu("usuarios")}
          >
            <span>
              <FaUser className="me-2" /> Usuarios
            </span>
            <FaChevronDown
              style={{
                transform:
                  open === "usuarios" ? "rotate(180deg)" : "rotate(0)",
                transition: "0.3s",
              }}
            />
          </div>

          {open === "usuarios" && (
            <ul className="nav flex-column ms-4 mt-2">
              <li>
                <span className="nav-link text-white">Registrar Usuario</span>
              </li>
              <li>
                <span className="nav-link text-white">Usuarios</span>
              </li>
            </ul>
          )}
        </li>

        {/* PRODUCTOS */}
        <li className="nav-item">
          <div
            className="nav-link text-white d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => toggleMenu("productos")}
          >
            <span>
              <FaBox className="me-2" /> Productos
            </span>
            <FaChevronDown
              style={{
                transform:
                  open === "productos" ? "rotate(180deg)" : "rotate(0)",
                transition: "0.3s",
              }}
            />
          </div>

          {open === "productos" && (
            <ul className="nav flex-column ms-4 mt-2">
              <li>
                <Link to="/admin/productos" className="nav-link text-white">
                  Productos
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/productos/agregar"
                  className="nav-link text-white"
                >
                  Agregar Producto
                </Link>
              </li>
            </ul>
          )}
        </li>

        {/* PEDIDOS */}
        <li className="nav-item">
          <div
            className="nav-link text-white d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => toggleMenu("pedidos")}
          >
            <span>
              <FaClipboardList className="me-2" /> Pedidos
            </span>
            <FaChevronDown
              style={{
                transform:
                  open === "pedidos" ? "rotate(180deg)" : "rotate(0)",
                transition: "0.3s",
              }}
            />
          </div>

          {open === "pedidos" && (
            <ul className="nav flex-column ms-4 mt-2">
              <li>
                <Link
                  to="/admin/listar-pedido"
                  className="nav-link text-white"
                >
                  Pedidos
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/crear-pedido"
                  className="nav-link text-white"
                >
                  Agregar Pedido
                </Link>
              </li>
            </ul>
          )}
        </li>

        {/* RECIBO */}
        <li className="nav-item">
          <span className="nav-link text-white">
            <FaReceipt className="me-2" /> Recibo
          </span>
        </li>

        {/* CLIENTES */}
        <li className="nav-item">
          <div
            className="nav-link text-white d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => toggleMenu("clientes")}
          >
            <span>
              <FaUsers className="me-2" /> Clientes
            </span>
            <FaChevronDown
              style={{
                transform:
                  open === "clientes" ? "rotate(180deg)" : "rotate(0)",
                transition: "0.3s",
              }}
            />
          </div>

          {open === "clientes" && (
            <ul className="nav flex-column ms-4 mt-2">
              <li>
                <Link
                  to="/admin/clientes-agregar"
                  className="nav-link text-white"
                >
                  Agregar Cliente
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/clientes-lista"
                  className="nav-link text-white"
                >
                  Clientes
                </Link>
              </li>
            </ul>
          )}
        </li>

        {/* PROVEEDORES */}
        <li className="nav-item">
          <div
            className="nav-link text-white d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => toggleMenu("proveedores")}
          >
            <span>
              <FaTruck className="me-2" /> Proveedores
            </span>
            <FaChevronDown
              style={{
                transform:
                  open === "proveedores" ? "rotate(180deg)" : "rotate(0)",
                transition: "0.3s",
              }}
            />
          </div>

          {open === "proveedores" && (
            <ul className="nav flex-column ms-4 mt-2">
             
              <li>
                 <Link to="/admin/proveedores" className="nav-link text-white">
            Ver proveedores
        </Link>
              </li>
            </ul>
          )}
        </li>

        {/* CATEGORÍAS */}
<li className="nav-item">
  <div
    className="nav-link text-white d-flex justify-content-between align-items-center"
    style={{ cursor: "pointer" }}
    onClick={() => toggleMenu("categorias")}
  >
    <span>
      <FaFolderOpen className="me-2" /> Categorías
    </span>
    <FaChevronDown
      style={{
        transform: open === "categorias" ? "rotate(180deg)" : "rotate(0)",
        transition: "0.3s",
      }}
    />
  </div>

  {open === "categorias" && (
    <ul className="nav flex-column ms-4 mt-2">
      <li>
        <Link to="/admin/categorias" className="nav-link text-white">
          Ver Categorías
        </Link>
      </li>
    </ul>
  )}
</li>


{/* STOCK */}
<li className="nav-item">
  <div
    className="nav-link text-white d-flex justify-content-between align-items-center"
    style={{ cursor: "pointer" }}
    onClick={() => toggleMenu("stock")}
  >
    <span>
      <FaClipboardList className="me-2" /> Stock
    </span>
    <FaChevronDown
      style={{
        transform: open === "stock" ? "rotate(180deg)" : "rotate(0)",
        transition: "0.3s",
      }}
    />
  </div>

  {open === "stock" && (
    <ul className="nav flex-column ms-4 mt-2">
      <li>
        <Link to="/admin/stock" className="nav-link text-white">
          Ver Stock
        </Link>
      </li>
    </ul>
  )}
</li>


{/* ENTRADA PRODUCTO */}
<li className="nav-item">
  <div
    className="nav-link text-white d-flex justify-content-between align-items-center"
    style={{ cursor: "pointer" }}
    onClick={() => toggleMenu("entradaProducto")}
  >
    <span>
      <FaClipboardList className="me-2" /> Entrada Producto
    </span>
    <FaChevronDown
      style={{
        transform: open === "entradaProducto" ? "rotate(180deg)" : "rotate(0)",
        transition: "0.3s",
      }}
    />
  </div>

  {open === "entradaProducto" && (
    <ul className="nav flex-column ms-4 mt-2">
      <li>
        <Link to="/admin/entradas-producto" className="nav-link text-white">
          Ver Entradas
        </Link>
      </li>
    </ul>
  )}
</li>
        {/* MÉTODOS DE PAGO */}
        <li className="nav-item">
          <div
            className="nav-link text-white d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => toggleMenu("metodos")}
          >
            <span>
              <FaCreditCard className="me-2" /> Métodos de Pago
            </span>
            <FaChevronDown
              style={{
                transform:
                  open === "metodos" ? "rotate(180deg)" : "rotate(0)",
                transition: "0.3s",
              }}
            />
          </div>

          {open === "metodos" && (
            <ul className="nav flex-column ms-4 mt-2">
              <li>
                <span className="nav-link text-white">Agregar Método</span>
              </li>
              <li>
                <span className="nav-link text-white">Métodos</span>
              </li>
            </ul>
          )}
        </li>
      </ul>
    </div>
  );
}