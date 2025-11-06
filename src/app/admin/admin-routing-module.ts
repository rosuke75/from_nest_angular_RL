import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Perfil} from './components/perfil/perfil'
import { Categoria } from './inventario/components/categoria/categoria';
import { Layout } from './layout/layout';
import path from 'path';

const routes: Routes = [
  {
    path:"",
    component:Layout,
    children:[
      {
        path:"perfil",
        component:Perfil
      },
      {
        path:"categoria",
        component:Categoria
      }
    ]
  },
]


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
