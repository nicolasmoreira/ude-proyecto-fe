import { CST } from "../../CST";

export class LobbyScene extends Phaser.Scene {

    constructor() {
        super({
            key: CST.SCENES.LobbyScene,
        });
     }




     async create(){
        this.add.image(this.game.renderer.width / 2, this.game.renderer.height * 0.2, CST.IMAGENES.TITULO_LOBBY)
        let playButton = this.add
            .image(this.game.renderer.width / 2, this.renderer.height / 2 -200, CST.IMAGENES.PLAY)
            .setDepth(1);
        playButton.setInteractive();
        playButton.on("pointerup", () => {
            this.scene.start(CST.SCENES.PLAY);
           
        });
        
    }
     

}

