import {
  Component,
  AfterViewInit,
  ViewChild
} from '@angular/core';

import { IonModal } from '@ionic/angular';
import { CocktailService } from '../services/cocktail';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage implements AfterViewInit {

  cocktails: any[] = [];

  selectedCocktail: any = {};

  @ViewChild(IonModal)
  modal!: IonModal;

  constructor(
    private cocktailService: CocktailService
  ) {}

  ngAfterViewInit(): void {

    this.cocktailService
      .getCocktails()
      .subscribe((data: any) => {

        console.log(data);

        this.cocktails = data.drinks || [];

      });

  }

  getCocktail(id: string) {

    this.cocktailService
      .getCocktailDetail(id)
      .subscribe((data: any) => {

        this.selectedCocktail = data.drinks[0];

        this.modal.present();

      });

  }

  cancel() {

    this.modal.dismiss();

  }

}