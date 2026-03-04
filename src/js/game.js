import Character from './domain.js';

export default class Game {
  start() {
    console.log('game started');
  }
}

export class GameSavingData {
  constructor() {
    this.saved = true;
  }
}

export function readGameSaving() {
  console.log('reading game save');
}

export function writeGameSaving() {
  console.log('writing game save');
}