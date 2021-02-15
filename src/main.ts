import "phaser";
import { GAME_EVENTS } from "./app/common/events";
import {LoadScene} from "./app/scenes/LoadScene"
import {MenuScene} from "./app/scenes/MenuScene"
import {PlayScene} from "./app/scenes/PlayScene";
import {notifyServer} from "./app/services/web-scoket-client";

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
  notifyServer(GAME_EVENTS.MOVIMIENTO_AVION, {x: 1, y: 1})
};
