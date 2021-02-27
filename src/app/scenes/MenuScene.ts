import { CST } from "./../../CST";
export class MenuScene extends Phaser.Scene {
    constructor() {
        super({
            key: CST.SCENES.MENU,
        });
    }

    init(data: any) {}

    create() {
        this.add.image(this.game.renderer.width / 2, this.game.renderer.height * 0.2, CST.IMAGENES.TITULO).setDepth(1);
        this.add.image(0, 0, CST.IMAGENES.FONDO).setOrigin(0).setDepth(0);
        let playButton = this.add
            .image(this.game.renderer.width / 2, this.renderer.height / 2, CST.IMAGENES.PLAY)
            .setDepth(1);
        let joinButton = this.add
            .image(this.game.renderer.width / 4, this.renderer.height / 4, CST.IMAGENES.PLAY)
            .setDepth(1);
        /*
        let hoverSprite = this.add.sprite(100,100,"cat").setDepth(2);
        hoverSprite.setScale(2);
        hoverSprite.setVisible(false);
        this.anims.create({
            key:"walk",
            frameRate: 4,
            repeat: -1,
            frames: this.anims.generateFrameNumbers("cat",{
                frames: [0,1,2,3]
            })
        })
        */
        let avion = this.add.image(100, 100, CST.IMAGENES.AVION).setDepth(3).setScale(2);
        avion.setScale(0.35);
        avion.setVisible(false);

        let avion2 = this.add.image(100, 100, CST.IMAGENES.AVION).setDepth(3).setScale(2);
        avion2.setScale(0.35);
        avion2.setVisible(false);
        /*
        this.sound.play(CST.AUDIO.TITLE,{
            loop :true
                 })
        */
        playButton.setInteractive();
        playButton.on("pointerover", () => {
            avion.setVisible(true);
            avion.x = playButton.x - 175;
            avion.y = playButton.y;
            /*
           hoverSprite.setVisible(true);
           hoverSprite.play("walk");
           hoverSprite.x = hoverSprite.x +175
           hoverSprite.y = playButton.y
           */
        });

        joinButton.setInteractive();
        joinButton.on("pointerover", () => {
            avion2.setVisible(true);
            avion2.x = joinButton.x - 175;
            avion2.y = joinButton.y;
        });

        playButton.on("pointerout", () => {
            avion.setVisible(false);
            avion.x = avion.x - 175;
        });

        joinButton.on("pointerout", () => {
            avion2.setVisible(false);
            avion2.x = avion2.x - 175;
        });

        playButton.on("pointerup", () => {
            this.scene.start(CST.SCENES.LobbyScene, { idJugador: 1 });
            this.sound.stopAll();
        });

        joinButton.on("pointerup", () => {
            this.scene.start(CST.SCENES.LobbyScene, { idJugador: 2 });
            this.sound.stopAll();
        });
    }
}
