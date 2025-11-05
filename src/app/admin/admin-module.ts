import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Cliente } from './pedido/components/cliente/cliente';
import { ListaPedido } from './pedido/components/lista-pedido/lista-pedido';
import { NuevoPedido } from './pedido/components/nuevo-pedido/nuevo-pedido';


@NgModule({
  declarations: [
    Cliente,
    ListaPedido,
    NuevoPedido
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
