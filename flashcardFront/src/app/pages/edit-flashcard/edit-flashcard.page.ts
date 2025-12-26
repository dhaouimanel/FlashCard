import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FlashcardService } from '../../services/flashcard.service';

@Component({
  selector: 'app-edit-flashcard',
  templateUrl: './edit-flashcard.page.html',
  styleUrls: ['./edit-flashcard.page.scss'],
  standalone: false
})
export class EditFlashcardPage implements OnInit {
  id!: string;
  card: any = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: FlashcardService
  ) {}

  async ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id')!;
    const cards = await this.service.getAll();
    this.card = cards.find((c: any) => c._id === this.id);
  }

  async updateCard() {
    await this.service.update(this.id, this.card);
    this.router.navigateByUrl('/');
  }
}
