import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FlashcardService } from '../../services/flashcard.service';
import { ModalController } from '@ionic/angular';
import { Flashcard } from '../../models/flashcard.model';
import { AlertController } from '@ionic/angular'; // Ajout pour les alertes

@Component({
  selector: 'app-add-flashcard',
  templateUrl: './add-flashcard.page.html',
  styleUrls: ['./add-flashcard.page.scss'],
  standalone: false
})
export class AddFlashcardPage implements OnInit {

  card: Flashcard = {
    title: '',
    question: '',
    answer: '',
    category: 'Général' // Catégorie par défaut
  };
  categories: string[] = ['Général']; // Commence avec une catégorie par défaut
  newCategory: string = '';

  constructor(
    private service: FlashcardService,
    private router: Router,
    private modalCtrl: ModalController,
    private alertController: AlertController
  ) {}

  async ngOnInit() {
    await this.loadCategories();
  }

  async loadCategories() {
    try {
      const allCards: Flashcard[] = await this.service.getAll();

      // Extraire les catégories uniques
      const uniqueCategories = new Set<string>();

      allCards.forEach(card => {
        if (card.category && card.category.trim() !== '') {
          uniqueCategories.add(card.category);
        }
      });

      // Ajouter 'Général' si aucune catégorie n'existe
      if (uniqueCategories.size === 0) {
        uniqueCategories.add('Général');
      }

      this.categories = Array.from(uniqueCategories);

      // Sélectionner la première catégorie par défaut
      if (this.categories.length > 0 && !this.card.category) {
        this.card.category = this.categories[0];
      }
    } catch (error) {
      console.error('Erreur lors du chargement des catégories:', error);
      this.categories = ['Général'];
      this.card.category = 'Général';
    }
  }

  async addCategory() {
    const cat = this.newCategory.trim();

    if (!cat) {
      this.showAlert('Erreur', 'Veuillez entrer un nom de catégorie');
      return;
    }

    if (cat.length > 30) {
      this.showAlert('Erreur', 'Le nom de la catégorie ne doit pas dépasser 30 caractères');
      return;
    }

    // Vérifier si la catégorie existe déjà (insensible à la casse)
    const existingCategory = this.categories.find(
      existing => existing.toLowerCase() === cat.toLowerCase()
    );

    if (existingCategory) {
      this.showAlert('Info', `La catégorie "${existingCategory}" existe déjà`);
      this.card.category = existingCategory; // Sélectionner la catégorie existante
      this.newCategory = '';
      return;
    }

    // Ajouter la nouvelle catégorie
    this.categories.push(cat);
    this.card.category = cat; // Sélectionner automatiquement
    this.newCategory = '';
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }

  close() {
    this.modalCtrl.dismiss(null, 'cancel');
  }

  async addCard() {
    // Validation des champs obligatoires
    if (!this.card.title?.trim()) {
      this.showAlert('Champ requis', 'Le titre est obligatoire');
      return;
    }

    if (!this.card.question?.trim()) {
      this.showAlert('Champ requis', 'La question est obligatoire');
      return;
    }

    if (!this.card.answer?.trim()) {
      this.showAlert('Champ requis', 'La réponse est obligatoire');
      return;
    }

    // Limitation des caractères
    if (this.card.question.length > 500) {
      this.showAlert('Trop long', 'La question ne doit pas dépasser 500 caractères');
      return;
    }

    if (this.card.answer.length > 1000) {
      this.showAlert('Trop long', 'La réponse ne doit pas dépasser 1000 caractères');
      return;
    }

    try {
      let result;

      if (this.card._id) {
        // Mode édition
        result = await this.service.update(this.card._id, this.card);
      } else {
        // Mode création
        result = await this.service.add(this.card);
      }

      // Fermer le modal avec les données
      this.modalCtrl.dismiss(result, 'success');
    } catch (error: any) {
      console.error('Erreur lors de la sauvegarde:', error);
      this.showAlert('Erreur', error.message || 'Impossible de sauvegarder la carte');
    }
  }
}
