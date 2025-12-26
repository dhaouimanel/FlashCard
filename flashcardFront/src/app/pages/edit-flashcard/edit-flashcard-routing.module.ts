import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditFlashcardPage } from './edit-flashcard.page';

const routes: Routes = [
  {
    path: '',
    component: EditFlashcardPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditFlashcardPageRoutingModule {}
