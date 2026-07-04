import { Component, computed, effect, input } from '@angular/core';

@Component({
  selector: 'app-cart-ingredients-list',
  imports: [],
  template: ` <h2>liste des ingredients</h2> 
  <ul>
    @for(ingredient of ingredientDisplays(); track $index){
      <li class="my-2">{{ingredient[0]}}:<strong>{{ingredient[1]}}</strong></li>
    }@empty {
        <p>Aucun ingredient n'a ete ajouter</p>
      }
  </ul>`,
  styles: `:host{ display: block;}`,
})
export class CartIngredientsList {
  ingredients = input<string[]>([]);
  ingredientDisplays = computed(()=> 
   Object.entries(this.ingredients().reduce((acc, i) => {
   if (acc[i]){
    acc[i]++
   }else{
    acc[i] = 1
   }
   return acc;
  }, {} as {[s: string]:number})));

 
}
