import "phaser";
import {LoadScene} from "./scenes/LoadScene"
import {MenuScene} from "./scenes/MenuScene"
import { PlayScene } from "./scenes/PlayScene";

const config: Phaser.Types.Core.GameConfig = {
  title: "Starfall",
  width: 800,
  height: 600,
  parent: "game",
  scene: [LoadScene,MenuScene,PlayScene],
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

export class StarfallGame extends Phaser.Game {
  constructor(config: Phaser.Types.Core.GameConfig) {
    super(config);
  }
};

window.onload = () => {
  var game = new StarfallGame(config);
};