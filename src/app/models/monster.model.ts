import { MonsterType } from "../utils/monster.utils"

export class Monster {
    name: string = "Monster"
    image: string = "images/kassa-guitarra.jpg"
    type: MonsterType = MonsterType.ELECTRIC
    hp: number = 50
    figureCaption: string = "N°025 Monster"
    attackName: string = "Éclair de Colère"
    attackStrength: number = 75
    attackDescription: string = "Le monstre affirme sa rage dans minimum cinq régions de la planète Terra. Son action ne peut être annulée."
}