import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import AdminLayout from "./components/layouts/AdminLayout.jsx";

import ListarProductos from "./components/productos/ListarProductos.jsx";
import ListarCategorias from "./components/categoria/ListarCategoria.jsx";
import ListarSubCategorias from "./components/subcategoria/ListarSubCategorias.jsx";
import ListarProveedores from "./components/proveedores/Listarproveedores.jsx";
import EntradaProducto from "./components/entradaProducto/EntradaProducto.jsx";
import ListarProductoEntrada from "./components/productoEntrada/ListarProductoEntrada.jsx";
import ListarStock from "./components/Stock/ListarStock.jsx";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminLayout />}>
      
        <Route path="productos" element={<ListarProductos />} />

       
        <Route path="categorias" element={<ListarCategorias />} />
        <Route
          path="subcategorias/:categoriaId"
          element={<ListarSubCategorias />}
        />

        
        <Route path="proveedores" element={<ListarProveedores />} />

       
        <Route path="entradas-producto" element={<EntradaProducto />} />

        <Route
          path="entradas-producto/:codigoEntrada/detalle"
          element={<ListarProductoEntrada />}
        />

        <Route path="stock" element={<ListarStock />} />
      </Route>

      <Route path="/" element={<Navigate to="/admin/productos" replace />} />

      <Route
        path="*"
        element={
          <div className="container mt-5 text-center">
            <h1>404</h1>
            <p>Ruta no encontrada.</p>
          </div>
        }
      />
    </Routes>
  );
}

export default App;