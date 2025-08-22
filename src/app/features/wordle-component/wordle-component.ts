import { Component, inject, OnInit } from '@angular/core';
import { WordleService } from '../../services/wordle-service';
import { AngularMaterialModuleModule } from '../../modules/angular-material-module/angular-material-module-module';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { WordleModel } from '../../models/wordle-model';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-wordle-component',
  imports: [AngularMaterialModuleModule, ReactiveFormsModule, CommonModule],
  templateUrl: './wordle-component.html',
  styleUrl: './wordle-component.css'
})
export class WordleComponent implements OnInit {
  snackBar = inject(MatSnackBar)
  attemptForm: FormGroup;
  wordChecker: WordleModel[][] = [];
  newWord: string[] = [];
  attempts = 5;

  constructor(private wordleService: WordleService,
    private formBuilder: FormBuilder
  ){
    this.wordleService.setWord('acbje');
    this.attemptForm = this.formBuilder.group({
      row: this.formBuilder.array([])
    });
  }

  ngOnInit(){
      for(let i=0; i<this.attempts; i++){
        this.addRow();
    }
  }

  addRow(){
    const row = this.formBuilder.group({
      1: [''],
      2: [''],
      3: [''],
      4: [''],
      5: ['']
    });
    (this.attemptForm.get('row') as FormArray).push(row);
  }

  get rows(): FormArray{
    return this.attemptForm.get('row') as FormArray;
  }

  onLetterChange(index: number) {
    const rowGroup = (this.attemptForm.get('row') as FormArray).at(index) as FormGroup;
    if (this.attempts > 0) {
      let word = '';
      word =
        rowGroup.value['1'] +
        rowGroup.value['2'] +
        rowGroup.value['3'] +
        rowGroup.value['4'] +
        rowGroup.value['5'];
      if (word.length === 5) {
        this.newWord[index] = word
        this.wordChecker[index] = this.wordleService.tryWord(this.newWord[index]);
        if (this.wordChecker[index][0].color === 'green' &&
            this.wordChecker[index][1].color === 'green' &&
            this.wordChecker[index][2].color === 'green' &&
            this.wordChecker[index][3].color === 'green' &&
            this.wordChecker[index][4].color === 'green') {
           this.snackBar.open('Congratulations! You guessed the word!', 'Close', {
             duration: 5000
           });
          return;
        }
        rowGroup.disable();
        this.attempts--;
      }
    }
    if(this.attempts === 0){
      this.snackBar.open('Game Over! You have no more attempts left.', 'Close', {
        duration: 5000
      });
    }
  }

  resetGame() {
    this.attempts = 5;
    this.newWord = [];
    this.wordChecker = [];
    this.attemptForm.reset();
    (this.attemptForm.get('row') as FormArray).clear();
    this.ngOnInit();
  }

}

