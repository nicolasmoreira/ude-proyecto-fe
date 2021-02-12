import "phaser";
import {LoadScene} from "./scenes/LoadScene"
import {MenuScene} from "./scenes/MenuScene"
import { PlayScene } from "./scenes/PlayScene";

const config: Phaser.Types.Core.GameConfig = {
  title: "Juego De Aviones",
  width: 1920,
  height: 1080,
  parent: "game",
  scene: [LoadScene,MenuScene,PlayScene],
  backgroundColor: '0xF4CCA1',
  physics: {
    default: "arcade",
    arcade: {
      debug: true
    }
  },
  render:{
    pixelArt: true
  } 
};

export class Juego extends Phaser.Game {
  constructor(config: Phaser.Types.Core.GameConfig) {
    super(config);
  }
};


window.onload = () => {
  var game = new Juego(config);
};
