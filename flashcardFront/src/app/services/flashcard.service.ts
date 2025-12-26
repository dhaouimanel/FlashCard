import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class FlashcardService {
  apiUrl = 'http://10.43.131.48:3000/api/flashcards';


  async getAll() {
    const res = await axios.get(this.apiUrl);
    return res.data;
  }


  async add(card: any) {
    const res = await axios.post(this.apiUrl, card);
    return res.data;
  }


  async update(id: string, card: any) {
    const res = await axios.put(`${this.apiUrl}/${id}`, card);
    return res.data;
  }


  async delete(id: string) {
    const res = await axios.delete(`${this.apiUrl}/${id}`);
    return res.data;
  }
}
