import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ NUEVO

import DataGrid, {
  Column,
  Editing,
  Paging,
  Pager,
  SearchPanel,
} from "devextreme-react/data-grid";

import {
  getEntradas,
  crearEntrada,
  updateEntrada,
  deleteEntrada,
} from "../../services/entradaProducto";

import "../../assets/estilos/ListarCategorias.css";

const ListarEntradaProductos = () => {
  const [entradas, setEntradas] = useState([]);
  const navigate = useNavigate(); // ✅ NUEVO

  const cargarEntradas = async () => {
    const data = await getEntradas();
    setEntradas(data);
  };

  useEffect(() => {
    cargarEntradas();
  }, []);

  const onRowInserted = async (e) => {
    await crearEntrada(e.data);
    cargarEntradas();
  };

  const onRowUpdated = async (e) => {
    await updateEntrada(e.data.codigoEntrada, e.data);
    cargarEntradas();
  };

  const onRowRemoved = async (e) => {
    await deleteEntrada(e.data.codigoEntrada);
    cargarEntradas();
  };

  return (
    <div className="contenedor-tabla">
      <h2 className="titulo-tabla">📥 Entradas de Productos</h2>
      <p className="subtitulo-tabla">Listado de entradas registradas</p>

      <DataGrid
        dataSource={entradas}
        keyExpr="codigoEntrada"
        showBorders={true}
        onRowInserted={onRowInserted}
        onRowUpdated={onRowUpdated}
        onRowRemoved={onRowRemoved}
      >
        <SearchPanel visible={true} />

        <Editing
          mode="row"
          allowAdding={true}
          allowUpdating={true}
          allowDeleting={true}
          useIcons={false}
        />

        <Column
          dataField="codigoEntrada"
          caption="ID"
          width={80}
          allowEditing={false}
        />

        <Column dataField="fechaEntrada" caption="Fecha Entrada" dataType="date" />

        <Column dataField="numeroFacturaEntrada" caption="N° Factura" />

        <Column dataField="documentoProveedor" caption="Proveedor" />

        {/* ✅ NUEVA COLUMNA - DETALLE */}
        <Column
          caption="Detalle"
          alignment="center"
          cellRender={({ data }) => (
            <button
              className="btn btn-success btn-sm"
              onClick={() =>
                navigate(`/admin/entradas-producto/${data.codigoEntrada}/detalle`)
              }
            >
              Ver Detalle
            </button>
          )}
        />

        <Paging defaultPageSize={5} />
        <Pager showPageSizeSelector={true} allowedPageSizes={[5, 10, 20]} />
      </DataGrid>
    </div>
  );
};

export default ListarEntradaProductos;