import { Component, OnInit } from '@angular/core';
import { FlashcardService } from '../../services/flashcard.service';
import { ModalController } from '@ionic/angular';
import { AddFlashcardPage } from '../add-flashcard/add-flashcard.page';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {
  cards: any[] = [];
  filteredCards: any[] = [];
  searchText = '';
  categories: string[] = [];
  selectedCategory: string = '';

  constructor(
    private flashcardService: FlashcardService,
    private modalCtrl: ModalController,
    private router: Router,
    private alertController: AlertController
  ) {}

  async ngOnInit() {
    await this.loadCards();
  }

  async loadCards() {
    try {
      this.cards = await this.flashcardService.getAll();
      this.filteredCards = [...this.cards];

      // Extraire les catégories uniques
      const uniqueCategories = new Set<string>();
      this.cards.forEach(c => {
        if (c.category && c.category.trim() !== '') {
          uniqueCategories.add(c.category);
        }
      });

      this.categories = Array.from(uniqueCategories);
    } catch (error) {
      console.error('Erreur chargement cartes:', error);
    }
  }

  async deleteCard(id: string) {
    const alert = await this.alertController.create({
      header: 'Confirmation',
      message: 'Voulez-vous vraiment supprimer cette carte ?',
      buttons: [
        {
          text: 'Annuler',
          role: 'cancel'
        },
        {
          text: 'Supprimer',
          handler: async () => {
            try {
              await this.flashcardService.delete(id);
              await this.loadCards();
            } catch (error) {
              console.error('Erreur suppression:', error);
            }
          }
        }
      ]
    });

    await alert.present();
  }

  // Méthode pour aller à l'édition
  goToEdit(id: string) {
    this.router.navigate(['/edit-flashcard', id]);
  }

  // Méthode pour aller au mode révision
  goToQuiz() {
    this.router.navigate(['/quiz']);
  }

  filterCards() {
    const text = this.searchText.toLowerCase();
    this.filteredCards = this.cards.filter(c => {
      const matchesText =
        c.title.toLowerCase().includes(text) ||
        (c.category || '').toLowerCase().includes(text) ||
        (c.question || '').toLowerCase().includes(text) ||
        (c.answer || '').toLowerCase().includes(text);

      const matchesCategory = this.selectedCategory ?
        c.category === this.selectedCategory : true;

      return matchesText && matchesCategory;
    });
  }

  async openAddModal() {
    const modal = await this.modalCtrl.create({
      component: AddFlashcardPage,
      cssClass: 'modern-modal',
      backdropDismiss: false
    });

    modal.onDidDismiss().then(async res => {
      if (res.data) {
        await this.loadCards();
      }
    });

    await modal.present();
  }
}
