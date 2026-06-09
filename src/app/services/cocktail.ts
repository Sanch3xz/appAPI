import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CocktailService {

  constructor(private http: HttpClient) {}

  getCocktails() {

    return this.http.get(
      'https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Ordinary_Drink'
    );

  }

  getCocktailDetail(id: string) {

    return this.http.get(
      `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`
    );

  }

}