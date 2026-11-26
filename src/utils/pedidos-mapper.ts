import { Pedido } from '../dto/pedido';
import { PedidoApi } from '../dto/pedido-api';

export class PedidosMapper {
  /**
   * Transforma un objeto PedidoApi (proveniente de Mockoon)
   * a un modelo Pedido limpio y seguro para el Frontend.
   */
  public toPedido(api: PedidoApi): Pedido {
    const pedido = new Pedido();

    // Mapeo seguro con encadenamiento opcional y soporte para camelCase y snake_case
    pedido.id = api?.id ?? Date.now();
    pedido.nombreCliente = api?.nombreCliente ?? api?.nombre_cliente ?? 'Cliente Anónimo';

    // Normalizar tipo de pedido ('Combo' o 'Solo Hamburguesa')
    const tipo = (api?.tipoPedido ?? api?.tipo_pedido ?? 'Combo').trim();
    if (tipo.toLowerCase().includes('hamburguesa')) {
      pedido.tipoPedido = 'Solo Hamburguesa';
    } else {
      pedido.tipoPedido = 'Combo';
    }

    // Convertir total a número válido
    const parsedTotal = Number(api?.total ?? 0);
    pedido.total = isNaN(parsedTotal) ? 0 : parsedTotal;

    // Normalizar medio de pago ('Efectivo' o 'Tarjeta')
    const medio = (api?.medioPago ?? api?.medio_pago ?? 'Efectivo').trim();
    if (medio.toLowerCase().includes('tarjeta')) {
      pedido.medioPago = 'Tarjeta';
    } else {
      pedido.medioPago = 'Efectivo';
    }

    return pedido;
  }

  /**
   * Transforma una lista de objetos PedidoApi a una lista de Pedido
   */
  public toPedidoList(apiList: PedidoApi[]): Pedido[] {
    if (!Array.isArray(apiList)) {
      return [];
    }
    return apiList.map((item) => this.toPedido(item));
  }
}
