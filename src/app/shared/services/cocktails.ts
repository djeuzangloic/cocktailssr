import { Injectable, resource } from '@angular/core';
import { cocktail, cocktailForm } from '../../shared/interfaces/cocktail.interface';
@Injectable({
  providedIn: 'root',
})
export class CocktailsService {
  BASE_URL = 'https://restapi.fr/api/angucocktails';

  cocktailsResource = resource({
    loader: async (): Promise<cocktail[]> =>
    (await fetch(this.BASE_URL)).json(),
    
  });

  async deleteCocktail(cocktailId: string) {
    await fetch(`${this.BASE_URL}/${cocktailId}`, {
      method: `DELETE`,
    });
    this.cocktailsResource.reload();
  }
  async createCocktail(cocktailForm: cocktailForm) {
    const response = await fetch(`${this.BASE_URL}?delay=3`, {
      method:"post",
      body: JSON.stringify(cocktailForm),
      headers: {
        'content-Type': 'application/json',
      },
    });
    const body = await response.json();
    if(!response.ok){
      throw new Error(body);
    }
    this.cocktailsResource.reload();
    return body;
  }
  async editCocktail(cocktailId: string, cocktailForm: cocktailForm) {
    const response = await fetch(`${this.BASE_URL}/${cocktailId}`, {
      method:"PATCH",
      body: JSON.stringify(cocktailForm),
      headers: {
        'content-Type': 'application/json',
      },
    });
    const body = await response.json();
    if(!response.ok){
      throw new Error(body);
    }
    this.cocktailsResource.reload();
    return body;

  }
}
