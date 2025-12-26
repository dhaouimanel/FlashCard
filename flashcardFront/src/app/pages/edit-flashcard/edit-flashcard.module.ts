import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditFlashcardPageRoutingModule } from './edit-flashcard-routing.module';

import { EditFlashcardPage } from './edit-flashcard.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditFlashcardPageRoutingModule
  ],
  declarations: [EditFlashcardPage]
})
export class EditFlashcardPageModule {}
