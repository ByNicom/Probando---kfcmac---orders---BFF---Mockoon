import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { PedidoApi } from '../dto/pedido-api';

@Injectable()
export class PedidosService {
  private readonly logger = new Logger(PedidosService.name);
  // IMPORTANTE: Siempre http:// hacia Mockoon (puerto 3001)
  private readonly mockoonUrl = 'http://localhost:3001/api/pedidos';

  /**
   * Obtiene los pedidos desde Mockoon
   */
  async getPedidos(): Promise<PedidoApi[]> {
    try {
      this.logger.log(`Consultando pedidos en Mockoon: ${this.mockoonUrl}`);
      const response = await axios.get<PedidoApi[]>(this.mockoonUrl, {
        timeout: 5000,
      });
      return response.data;
    } catch (error) {
      this.logger.error(`Error al consultar Mockoon: ${error.message}`);
      // Fallback seguro: retorna arreglo vacío para que la app no colapse
      return [];
    }
  }

  /**
   * Envía un nuevo pedido a Mockoon
   */
  async createPedido(pedido: any): Promise<any> {
    try {
      this.logger.log(`Registrando nuevo pedido en Mockoon: ${this.mockoonUrl}`);
      const response = await axios.post(this.mockoonUrl, pedido, {
        timeout: 5000,
      });
      return response.data;
    } catch (error) {
      this.logger.error(`Error al enviar pedido a Mockoon: ${error.message}`);
      throw error;
    }
  }

  /**
   * Elimina un pedido por id en Mockoon
   */
  async deletePedido(id: string | number): Promise<any> {
    try {
      this.logger.log(`Eliminando pedido en Mockoon: ${this.mockoonUrl}/${id}`);
      const response = await axios.delete(`${this.mockoonUrl}/${id}`, {
        timeout: 5000,
      });
      return response.data;
    } catch (error) {
      this.logger.error(`Error al eliminar pedido en Mockoon: ${error.message}`);
      throw error;
    }
  }
}
