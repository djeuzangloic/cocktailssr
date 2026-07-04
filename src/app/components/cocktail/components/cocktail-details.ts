import { Component, input, output } from '@angular/core';
import { cocktail } from '../../../shared/interfaces/cocktail.interface';

@Component({
  selector: 'app-cocktail-details',
  imports: [],
  template: `<img class="mb-20" [src]="cocktail().imageUrl" />
    <h3 class="mb-20">{{ cocktail().name }}</h3>
    <p class="mb-20">{{ cocktail().description }}</p>
    <ul class="mb-20">
      @for (ingredient of cocktail().ingredients;track $index){
        <li class="my-2">{{ingredient}}</li>
      }
    </ul>
    <div class="flex">
      <button (click)="addIngredients.emit(cocktail().ingredients)" class="btn btn-primary">ajouter le cocktail au panier</button>
      <span class="flex-auto"></span>
      @if (isLiked()){
         <button 
      class="btn btn-primary"
      (click)="unlikecocktail.emit(cocktail()._id)"
      >Unlike</button>
      } @else {
        <button 
      class="btn btn-outline-primary"
      (click)="likecocktail.emit(cocktail()._id)"
      >Like</button>}
      
    
    </div>`,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
    img{
      height: 300px;
    }
    ul {
      list-style: disc;
      padding-left: 20px;
    }
    }
  `,
})
export class CocktailDetails {
  cocktail = input.required<cocktail>();
  isLiked = input.required<boolean>();
  likecocktail = output<string>();
  unlikecocktail = output<string>();
  addIngredients  = output<string[]>();
}
