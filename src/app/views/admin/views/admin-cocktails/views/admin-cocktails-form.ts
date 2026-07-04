import { Component, inject, input, linkedSignal, signal } from '@angular/core';
import { cocktail, cocktailForm } from '../../../../../shared/interfaces/cocktail.interface';
import { applyEach, form, FormField, FormRoot, required } from '@angular/forms/signals';
import { CocktailsService } from '../../../../../shared/services/cocktails';
import { Router } from '@angular/router';
import { httpResource } from '@angular/common/http';

@Component({
  selector: 'app-admin-cocktails-form',
  imports: [FormRoot, FormField],
  host: {class:'card'},
  styles:` .card { padding:8px;}`,
  template: `
  @if(cocktailId()){
    <h3>Edition d'un cocktail</h3> 
  }@else{
    <h3>Creation d'un cocktail</h3> 
  }


  <form [formRoot]="cocktailForm">
    <div class="flex flex-col gap-12 mb-10">
      <label for="name">Nom</label>
      <input type="text" id="name" [formField]="cocktailForm.name">
      @let name = cocktailForm.name();
      @if (name.touched()){
        @for(error of name.errors(); track error){
          <p class="error">{{error.message}}</p>
        }
      }
    </div>
    <div class="flex flex-col gap-12 mb-10">
      <label for="description">Description</label>
      <textarea row="3" type="text" id="description" [formField]="cocktailForm.description"></textarea>
      @let description = cocktailForm.description();
      @if (description.touched()){
        @for(error of description.errors(); track error){
          <p class="error">{{error.message}}</p>
        }
      }
    </div>
    <div class="flex flex-col gap-12 mb-10">
      <label for="imageUrl">Url</label>
      <input type="text" id="imageUrl" [formField]="cocktailForm.imageUrl">
      @let imageUrl = cocktailForm.imageUrl();
      @if (imageUrl.touched()){
        @for(error of imageUrl.errors(); track error){
          <p class="error">{{error.message}}</p>
        }
      }
    </div>
    <div class="flex flex-col gap-12 mb-10">
      <div class="flex align-items-center mb-20">
        <label class="flex-auto">Ingredient</label>
        <button
        class="btn btn-primary"
        type="button"
        (click)="addIngredient()"
      >
        Ajouter
      </button>
      </div>
      <ul class="mb-20 flex flex-col gap-12">
        @for(ingredient of cocktailForm.ingredients; track $index){
          <li class="flex align-items-center gap-12">
            <input type="text" class="flex-auto" [formField]="ingredient"/>
            <button
            class="btn btn-danger"
            type="button"
            (click)="deleteIngredient($index)"
            >
              Supprimer
            </button>

          </li>
          @if (ingredient().touched()){
          @for(error of ingredient().errors(); track error){
          <p class="error">{{error.message}}</p>
        }
      }
        }
      </ul>
    </div>
    <button 
      [disabled]="cocktailForm().submitting()"
      [class.disabled]="cocktailForm().invalid()|| cocktailForm().submitting()" 
      class="btn btn-primary"
    >
    Sauvegarder
  </button>

  </form>`,
  
})
export class AdminCocktailsForm {
  private cocktailService = inject(CocktailsService);
  private router = inject(Router);
  cocktailId = input<string | null>();
  cocktailResource = httpResource<cocktail | undefined>(()=>{
    const id = this.cocktailId();
    return id ? `${this.cocktailService.BASE_URL}/${id}`: undefined;
  })

  cocktailModel = linkedSignal<cocktail | undefined, cocktailForm>({
    source:() =>{
      return this.cocktailResource.hasValue() 
      ? this.cocktailResource.value() 
      : undefined ;
    },
    computation:(cocktail) => {
      if (cocktail){
        return{
          name: cocktail.name,    
          description: cocktail.description,
          imageUrl: cocktail.imageUrl,
          ingredients: [...cocktail.ingredients],
        }

      }else {
        return{
          name: '',    
          description: '',
          imageUrl: '',
          ingredients: [],
        };
      }
    },
    
  });
  cocktailForm = form(this.cocktailModel, (schemaPath) => {
    required(schemaPath.name, {
      message: 'le nom du cocktail est obligatoire',
    });
    required(schemaPath.description, {
      message: 'le description du cocktail est obligatoire',
    });
    required(schemaPath.imageUrl, {
      message: "l'url de l'image du cocktail est obligatoire",
    });
    applyEach(schemaPath.ingredients, (schemaPathIngredient) =>{
      required(schemaPathIngredient, {
        message: "le nom de l'ingredient est obligatoire"
      })
    })
  },
  {
    submission: {
      action: async (field) => {
        const cocktailFormValue = field().value();
        const cocktailId = this.cocktailId();
        if (cocktailId){
          await this.cocktailService.editCocktail(
            cocktailId, 
            cocktailFormValue,
          );  

        }else{
          await this.cocktailService.createCocktail(cocktailFormValue);  

        }
        this.router.navigateByUrl('admin/cocktails/list');         
      },
      onInvalid() {},
    },
  },
);

addIngredient(){
  this.cocktailForm.ingredients().value.update((ingredients) => [...ingredients, '']);
};
deleteIngredient(index: number){
  this.cocktailForm.ingredients().value.update((ingredients)=>ingredients.filter((_,Iindex)=> Iindex !== index));
}
}
