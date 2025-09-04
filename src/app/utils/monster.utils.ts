export enum MonsterType {
    PLANT = "plant",
    ELECTRIC = "electric",
    FIRE = "fire",
    WATER = "water",
}

export interface IMonsterProperties {
    imageUrl: string;
    color: string;
}

export const MonsterTypeProperties: {[key: string]: IMonsterProperties} = {
    [MonsterType.PLANT] : {
        imageUrl: 'icons/grass.svg',
        color: 'rgba(32, 112, 29)'
    },
    [MonsterType.ELECTRIC] : {
        imageUrl: 'icons/electric.svg',
        color: 'rgba(255, 252, 0)'
    },
    [MonsterType.FIRE] : {
        imageUrl: 'icons/fire.svg',
        color: 'rgba(252, 81, 81)'
    },
    [MonsterType.WATER] : {
        imageUrl: 'icons/water.svg',
        color: 'rgba(77, 197, 255)'
    }
}