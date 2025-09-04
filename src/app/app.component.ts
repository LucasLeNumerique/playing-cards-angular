import { Component, computed, effect, signal } from '@angular/core';
import { PlayingCardComponent } from "./components/playing-card/playing-card.component";
import { Monster } from './models/monster.model';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { MonsterType } from './utils/monster.utils';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.sass',
  imports: [PlayingCardComponent],
})
export class AppComponent {
  monsters!: Monster[]
  count: number = 0
  search = ''

  selectedMonsterIndex = signal(1)
  selectedMonster = computed(() => {
    return this.monsters[this.selectedMonsterIndex()]
  })

  constructor() {
    effect(() => {
      console.log(this.selectedMonster())
    })

    this.monsters = []

    const monster1 = new Monster()
    monster1.name = "La Colère de Yaoundé"
    monster1.hp = 50
    monster1.image = "images/kassa-guitarra.jpg"
    monster1.type = MonsterType.FIRE
    monster1.figureCaption = "N°020 Test"
    monster1.attackName = "Rage féroce"
    monster1.attackDescription = "Le monstre répand sa colère dans plus de cinq territoires. Son action ne peut être annulée"
    monster1.attackStrength = 20
    this.monsters.push(monster1)

    const monster2 = new Monster()
    monster2.name = "Monster Test 2"
    monster2.image = "images/Neymar_OM.jpg"
    monster2.type = MonsterType.WATER
    monster2.hp = 25
    monster2.figureCaption = "N°021 Test"
    monster2.attackName = "Bad Attack"
    monster2.attackDescription = "Irrelevant attack from irrelevant monster"
    monster2.attackStrength = 2
    this.monsters.push(monster2)
  }

  increaseCount() {
    this.count++
  }

  toggleMonster() {
    this.selectedMonsterIndex.set((this.selectedMonsterIndex() + 1) % this.monsters.length)
  }
}
