import { Component, computed, effect, inject, signal } from '@angular/core';
import { CocktailsList } from './components/cocktails-list';
import { CocktailDetails } from './components/cocktail-details';
import { cocktails } from '../../shared/data/cocktails.data';
import { cocktail } from '../../shared/interfaces/cocktail.interface';
import { CocktailsService } from '../../shared/services/cocktails';
import { CartService } from '../../shared/services/cart';

@Component({
  selector: 'app-cocktails',
  imports: [CocktailsList, CocktailDetails],
  template: `  
  <app-cocktails-list 
  [(selectedCocktailId)]="selectedCocktailId" 
  [likedCocktailIds]="likedCocktailIds()"
  (likecocktail)="likeCocktail($event)" 
  (unlikecocktail)="unlikeCocktail($event)" 
  [cocktails]= "cocktails()" 
  class="xs-w-full w-half card" />
  @let sc = selectedCocktail();
  @if(sc){
     <app-cocktail-details 
     (likecocktail)="likeCocktail($event)" 
     (unlikecocktail)="unlikeCocktail($event)"
     (addIngredients)="addIngredients($event)"     
     [cocktail]="sc" 
     [isLiked]="selectedCocktailLiked()"
     class="xs-w-full w-half card" /> 
  
  }`,
 styles: `
   :host {
    flex: 1 1 auto;
    display: flex;
    padding: 24px;
    gap:24px;
    @media screen and (max-width:820px) {
        flex-direction: column;
    }
   }
  `,
})
export class Cocktails {
  cocktailsService = inject(CocktailsService);
  cartService = inject(CartService);

  cocktails = computed(() => this.cocktailsService.cocktailsResource.value() || [] );
  selectedCocktailId = signal<string|null>(null);
  selectedCocktail = computed(() =>
    this.cocktails().find(({ _id }) => _id === this.selectedCocktailId())
  );
  selectedCocktailLiked = computed(() => {
    const selectedCocktailId = this.selectedCocktailId();
    return(
      selectedCocktailId ? this.likedCocktailIds().includes(selectedCocktailId): false
    );
    });

  likedCocktailIds = computed(() => this.cartService.likedCocktailIds());
  
  likeCocktail(cocktailId: string){
    this.cartService.likeCocktail(cocktailId);
  };

  unlikeCocktail(cocktailId: string){
    this.cartService.unlikeCocktail(cocktailId);
  };

  addIngredients(ingredients: string[]){
    this.cartService.addIngredients(ingredients);
  }

  // selectedCocktailName = computed (() => this.selectedCocktail()?.name);
 
  // selectCocktail(cocktailName: string){
  //   const newCocktail = this.cocktails().find(
  //     ({name})=> name === cocktailName
  //   );
  //   if(newCocktail){
  //     this.selectedCocktail.set(newCocktail);
  //   }
  // }

  // constructor(){
  //   effect(()=> {
  //     console.log(this.selectedCocktail());
  //   });
  // }
}
