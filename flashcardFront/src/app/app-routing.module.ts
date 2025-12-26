import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  // Page d'accueil
  {
    path: '',
    loadChildren: () => import('./pages/home/home.module').then(m => m.HomePageModule)
  },

  // Mode révision - NOUVELLE ROUTE
  {
    path: 'quiz',
    loadChildren: () => import('./pages/quiz/quiz.module').then(m => m.QuizPageModule)
  },

  // Ajouter une carte
  {
    path: 'add-flashcard',
    loadChildren: () => import('./pages/add-flashcard/add-flashcard.module').then(m => m.AddFlashcardPageModule)
  },

  // Éditer une carte (avec ID)
  {
    path: 'edit-flashcard/:id',
    loadChildren: () => import('./pages/edit-flashcard/edit-flashcard.module').then(m => m.EditFlashcardPageModule)
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
