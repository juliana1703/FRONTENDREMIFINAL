import axios from "axios";

const API_URL = "http://localhost:5073/api/productoes";


export const getProductos = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getProductosBySubCategoria = async (subCategoriaId) => {
  const response = await axios.get(
    `${API_URL}/subcategoria/${subCategoriaId}`
  );
  return response.data;
};

export const crearProducto = async (producto) => {
  const dto = {
    nombreProducto: producto.nombreProducto,
    entradaProducto: producto.entradaProducto,
    marcaProducto: producto.marcaProducto,
    precioProducto: producto.precioProducto,
    CodigoSubCategorias: producto.codigoSubCategorias,
    documentoProveedor: producto.documentoProveedor,
  };

  const response = await axios.post(API_URL, dto);
  return response.data;
};


export const updateProducto = async (id, producto) => {
  const dto = {
    nombreProducto: producto.nombreProducto,
    entradaProducto: producto.entradaProducto,
    marcaProducto: producto.marcaProducto,
    precioProducto: producto.precioProducto,
    CodigoSubCategorias: producto.codigoSubCategorias,
    documentoProveedor: producto.documentoProveedor,
  };

  const response = await axios.put(`${API_URL}/${id}`, dto);
  return response.data;
};

export const deleteProducto = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};