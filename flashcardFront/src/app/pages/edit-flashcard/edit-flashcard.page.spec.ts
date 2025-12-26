import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditFlashcardPage } from './edit-flashcard.page';

describe('EditFlashcardPage', () => {
  let component: EditFlashcardPage;
  let fixture: ComponentFixture<EditFlashcardPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EditFlashcardPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
