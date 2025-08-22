import { Injectable } from '@angular/core';
import { WordleModel } from '../models/wordle-model';

@Injectable({
  providedIn: 'root'
})
export class WordleService {

  private word: string = '';

  getWord(): string {
    return this.word;
  }

  setWord(newWord: string): void {
    this.word = newWord;
  }

  tryWord(word: string): WordleModel[] {
    let result: WordleModel[] = [];
      for (let i = 0; i < word.length; i++) {
        if(word[i] === this.word[i]) {
          result.push({ letter: word[i], color: 'green', guess: 1 });
        }
        else{
          let found = false;
          for(let j = 0; j < this.word.length; j++){
            if(word[i] === this.word[j]){
              result.push({ letter: word[i], color: 'yellow', guess: 2 });
              found = true;
              break;
            }
          }
          if(!found){
            result.push({ letter: word[i], color: 'red', guess: 0 });
          }
        }
      }
    return result;
  }
}
