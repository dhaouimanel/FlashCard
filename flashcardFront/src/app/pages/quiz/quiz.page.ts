import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FlashcardService } from '../../services/flashcard.service';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.page.html',
  styleUrls: ['./quiz.page.scss'],
  standalone: false
})
export class QuizPage implements OnInit {
  cards: any[] = [];
  currentIndex = 0;
  showAnswer = false;

  constructor(private service: FlashcardService, private router: Router) {}

  async ngOnInit() {
    this.cards = await this.service.getAll();
  }

  toggleAnswer() {
    this.showAnswer = !this.showAnswer;
  }

  nextCard() {
    this.showAnswer = false;
    this.currentIndex = (this.currentIndex + 1) % this.cards.length;
  }

  // 🔹 Nouvelle méthode pour revenir à la page Home
  goHome() {
    this.router.navigateByUrl('/');
  }
}
