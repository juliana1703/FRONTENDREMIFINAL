import React, { useEffect, useState } from "react";
import DataGrid, {
  Column,
  Paging,
  Pager,
  SearchPanel,
} from "devextreme-react/data-grid";

import { getStocks } from "../../services/stock";

import "../../assets/estilos/ListarCategorias.css";

const ListarStock = () => {
  const [stocks, setStocks] = useState([]);

  const cargarStocks = async () => {
    try {
      const data = await getStocks();
      setStocks(data);
    } catch (error) {
      console.error("Error cargando stock:", error);
    }
  };

  useEffect(() => {
    cargarStocks();

    const interval = setInterval(() => {
      cargarStocks();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="contenedor-tabla">
      <h2 className="titulo-tabla">📦 Stock</h2>
      <p className="subtitulo-tabla">Listado de stock actualizado automáticamente</p>

      <DataGrid
        dataSource={stocks}
        keyExpr="codigoStock"
        showBorders={true}
      >
        <SearchPanel visible={true} />

        <Column dataField="codigoStock" caption="ID Stock" width={90} />
        <Column dataField="codigoProducto" caption="Código Producto" />
        <Column dataField="stockMin" caption="Stock Mínimo" />
        <Column dataField="stockMax" caption="Stock Máximo" />
        <Column dataField="cantidadActual" caption="Cantidad Actual" />
        <Column dataField="estadoStock" caption="Estado" />

        <Paging defaultPageSize={5} />
        <Pager showPageSizeSelector={true} allowedPageSizes={[5, 10, 20]} />
      </DataGrid>
    </div>
  );
};

export default ListarStock;