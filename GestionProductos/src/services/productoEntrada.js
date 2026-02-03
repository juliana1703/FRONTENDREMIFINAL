import axios from "axios";

const API_URL = "http://localhost:5073/api/productoEntradas";


export const getProductoEntradas = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};


export const crearProductoEntrada = async (entrada) => {
  const dto = {
    codigoProducto: entrada.codigoProducto,
    codigoEntrada: entrada.codigoEntrada,
    cantidadProductoEntrada: entrada.cantidadProductoEntrada,
    valorUnitarioProductoEntrada: entrada.valorUnitarioProductoEntrada,
    totalProductoEntrada: entrada.totalProductoEntrada,
  };

  const response = await axios.post(API_URL, dto);
  return response.data;
};


export const updateProductoEntrada = async (id, entrada) => {
  const dto = {
    codigoProducto: entrada.codigoProducto,
    codigoEntrada: entrada.codigoEntrada,
    cantidadProductoEntrada: entrada.cantidadProductoEntrada,
    valorUnitarioProductoEntrada: entrada.valorUnitarioProductoEntrada,
    totalProductoEntrada: entrada.totalProductoEntrada,
  };

  const response = await axios.put(`${API_URL}/${id}`, dto);
  return response.data;
};


export const deleteProductoEntrada = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
