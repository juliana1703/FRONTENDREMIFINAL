import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import DataGrid, {
  Column,
  Editing,
  Paging,
  Pager,
  SearchPanel,
} from "devextreme-react/data-grid";

import {
  getProductoEntradas,
  crearProductoEntrada,
  updateProductoEntrada,
  deleteProductoEntrada,
} from "../../services/productoEntrada";

import { getProductos } from "../../services/productosService";

import "../../assets/estilos/ListarCategorias.css";

const ListarProductoEntrada = () => {
  const { codigoEntrada } = useParams();
  const [productoEntradas, setProductoEntradas] = useState([]);
  const [productos, setProductos] = useState([]);

  const cargarProductoEntradas = async () => {
    const data = await getProductoEntradas();


    const filtrados = data
      .filter((x) => String(x.codigoEntrada) === String(codigoEntrada))
      .map((x) => ({
        ...x,
        id: `${x.codigoEntrada}-${x.codigoProducto}`,
      }));

    setProductoEntradas(filtrados);
  };

  const cargarProductos = async () => {
    const data = await getProductos();
    setProductos(data);
  };

  useEffect(() => {
    cargarProductoEntradas();
    cargarProductos();
  }, [codigoEntrada]);

  const calcularTotal = (entrada) => {
    return (
      (entrada.cantidadProductoEntrada || 0) *
      (entrada.valorUnitarioProductoEntrada || 0)
    );
  };

  const onRowInserted = async (e) => {
    const nuevaEntrada = {
      ...e.data,
      codigoEntrada: Number(codigoEntrada),
      totalProductoEntrada: calcularTotal(e.data),
    };

    await crearProductoEntrada(nuevaEntrada);
    cargarProductoEntradas();
  };

  const onRowUpdated = async (e) => {
    const entradaActualizada = {
      ...e.data,
      codigoEntrada: Number(codigoEntrada),
      totalProductoEntrada: calcularTotal(e.data),
    };

    
    await updateProductoEntrada(e.data.codigoProducto, entradaActualizada);
    cargarProductoEntradas();
  };

  const onRowRemoved = async (e) => {
 
    await deleteProductoEntrada(e.data.codigoProducto);
    cargarProductoEntradas();
  };

  return (
    <div className="contenedor-tabla">
      <h2 className="titulo-tabla">📦 Detalle de Entrada</h2>
      <p className="subtitulo-tabla">
        Productos asociados a la factura #{codigoEntrada}
      </p>

      <DataGrid
        dataSource={productoEntradas}
        keyExpr="id"  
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

        <Column dataField="id" caption="ID" width={110} allowEditing={false} />

        <Column
          dataField="codigoProducto"
          caption="Producto"
          lookup={{
            dataSource: productos,
            valueExpr: "codigoProducto",
            displayExpr: "nombreProducto",
          }}
        />

        <Column
          dataField="cantidadProductoEntrada"
          caption="Cantidad"
          dataType="number"
        />

        <Column
          dataField="valorUnitarioProductoEntrada"
          caption="Valor Unitario"
          dataType="number"
          format={{ style: "currency", currency: "COP" }}
        />

        <Column
          dataField="totalProductoEntrada"
          caption="Total"
          dataType="number"
          format={{ style: "currency", currency: "COP" }}
          allowEditing={false}
        />

        <Paging defaultPageSize={5} />
        <Pager showPageSizeSelector={true} allowedPageSizes={[5, 10, 20]} />
      </DataGrid>
    </div>
  );
};

export default ListarProductoEntrada;