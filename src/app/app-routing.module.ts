import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { BloggerComponent } from './pages/blogger/blogger.component';

import { ContatoComponent } from './pages/contato/contato.component';
import { ApproveCommentComponent } from './components/approve-comment/approve-comment.component';
import { RejectCommentComponent } from './components/reject-comment/reject-comment.component';
import { LinksComponent } from './pages/links/links.component';

const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "sobre", component: AboutComponent },
  { path: 'servicos/:id', component: ServicesComponent },
  { path: "blog", component: BloggerComponent },
 
  { path: 'contato', component: ContatoComponent },
  { path: 'approve-comment', component: ApproveCommentComponent },
  { path: 'reject-comment', component: RejectCommentComponent },
  { path: 'links', component: LinksComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
