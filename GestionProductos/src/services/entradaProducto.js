import axios from "axios";

const API_URL = "http://localhost:5073/api/entradaProductoes";


export const getEntradas = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};


export const crearEntrada = async (entrada) => {
  const dto = {
    fechaEntrada: entrada.fechaEntrada,
    numeroFacturaEntrada: entrada.numeroFacturaEntrada,
    documentoProveedor: entrada.documentoProveedor,
  };

  const response = await axios.post(API_URL, dto);
  return response.data;
};


export const updateEntrada = async (id, entrada) => {
  const dto = {
    fechaEntrada: entrada.fechaEntrada,
    numeroFacturaEntrada: entrada.numeroFacturaEntrada,
    documentoProveedor: entrada.documentoProveedor,
  };

  const response = await axios.put(`${API_URL}/${id}`, dto);
  return response.data;
};


export const deleteEntrada = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
