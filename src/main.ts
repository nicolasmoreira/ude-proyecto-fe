import "phaser";
import { LoadScene } from "./app/scenes/LoadScene";
import { MenuScene } from "./app/scenes/MenuScene";
import { PlayScene } from "./app/scenes/PlayScene";
import { LobbyScene } from "./app/scenes/LobbyScene";
import LateralScene from "./app/scenes/LateralScene";


const config: Phaser.Types.Core.GameConfig = 
{
    title: "Juego de Aviones",
    width: 1024,
    height: 768,
    parent: "game",
    scene: [LoadScene, MenuScene, LobbyScene, PlayScene,LateralScene],
    backgroundColor: "0xF4CCA1",
    physics: 
    {
        default: "arcade",
        arcade: 
        {
            debug: true,
        },
    },
    render: 
    {
        pixelArt: true,
    },
};


export class Juego extends Phaser.Game
{
    constructor(config: Phaser.Types.Core.GameConfig)
    {
        super(config);
    }
}


window.onload = () => 
{
    var game = new Juego(config);
};
