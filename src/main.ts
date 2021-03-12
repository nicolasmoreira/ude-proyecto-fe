import "phaser";
import { LoadScene } from "./app/scenes/LoadScene";
import { MenuScene } from "./app/scenes/MenuScene";
import { PlayScene } from "./app/scenes/PlayScene";
import { LobbyScene } from "./app/scenes/LobbyScene";
import LateralScene from "./app/scenes/LateralScene";

const config: Phaser.Types.Core.GameConfig = {
    title: "*** BATALLA AEREA WORLD WAR I ***",
    parent: "game",
    scale: {
        mode: Phaser.Scale.FIT,
        //parent: 'phaser-example',
        width: 1280,
        height: 851
    },
    scene: [LoadScene, MenuScene, LobbyScene, PlayScene, LateralScene],
    backgroundColor: "FAF9F9",
    physics: {
        default: "arcade",
        arcade: {
            debug: false,
        },
    },
    render: {
        pixelArt: true,
    },
};

export class Juego extends Phaser.Game {
    constructor(config: Phaser.Types.Core.GameConfig) {
        super(config);
    }
}

window.onload = () => {
    var game = new Juego(config);
};
