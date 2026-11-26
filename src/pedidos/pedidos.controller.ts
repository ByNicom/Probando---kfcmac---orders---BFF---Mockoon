import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { PedidosService } from './pedidos.service';
import { PedidosMapper } from '../utils/pedidos-mapper';
import { Pedido } from '../dto/pedido';

@Controller('pedidos')
export class PedidosController {
  private readonly mapper = new PedidosMapper();

  constructor(private readonly pedidosService: PedidosService) {}

  /**
   * GET /pedidos
   * Obtiene pedidos de Mockoon, los transforma con el Mapper y los entrega limpios a React.
   */
  @Get()
  async getPedidos(): Promise<Pedido[]> {
    const apiData = await this.pedidosService.getPedidos();
    return this.mapper.toPedidoList(apiData);
  }

  /**
   * POST /pedidos
   * Recibe el nuevo pedido desde React y lo reenvía a Mockoon.
   */
  @Post()
  async createPedido(@Body() body: any) {
    return await this.pedidosService.createPedido(body);
  }

  /**
   * DELETE /pedidos/:id
   * Elimina el pedido por ID llamando a Mockoon.
   */
  @Delete(':id')
  async deletePedido(@Param('id') id: string) {
    return await this.pedidosService.deletePedido(id);
  }
}
