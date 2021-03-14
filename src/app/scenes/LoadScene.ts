import { CST } from "../../CST";

export class LoadScene extends Phaser.Scene {
    constructor() {
        super({
            key: CST.SCENES.LOAD,
        });
    }
    init() {}

    loadImages() {
        this.load.setPath("./assets/imagenes");

        for (let imagen in CST.IMAGENES) {
            //@ts-ignore
            this.load.image(CST.IMAGENES[imagen], CST.IMAGENES[imagen]);
        }
    }

    loadAudio() {
        this.load.setPath("./assets/audio");

        for (let audio in CST.AUDIO) {
            //@ts-ignore
            this.load.audio(CST.AUDIO[audio], CST.AUDIO[audio]);
        }
    }

    loadSprites() {
        this.load.setPath("./assets/sprites");
        for (let sprite in CST.SPRITES) {
            //@ts-ignore
            //this.load.spritesheet(CST.SPRITES[sprite],CST.SPRITES[sprite],105, 157);
            //this.load.spritesheet(CST.SPRITES[sprite],CST.SPRITES[sprite]);
        }
    }

    preload() {
        this.loadImages();
        this.loadAudio();
        this.loadSprites();

        this.load.spritesheet({
            key: "avionROJO",
            url: "avionROJO.png",
            frameConfig: {
                frameWidth: 147,
                frameHeight: 171,
                //startFrame:10,
                //endFrame: 65
            },
        });
        this.load.spritesheet({
            key: "torreta",
            url: "torreta.png",
            frameConfig: {
                frameWidth: 54,
                frameHeight: 47,
                //startFrame:10,
                //endFrame: 65
            },
        });

        this.load.spritesheet({
            key: "artilleria",
            url: "artilleria.png",
            frameConfig: {
                frameWidth: 151,
                frameHeight: 160,
                //startFrame:10,
                //endFrame: 65
            },
        });

      
        this.load.spritesheet({
            key: "avionAZUL",
            url: "avionAZUL.png",
            frameConfig: {
                frameWidth: 147,
                frameHeight: 171,
                //startFrame:10,
                //endFrame: 65
            },
        });

        this.load.spritesheet({
            key: "gas",
            url: "gas.png",
            frameConfig: {
                frameWidth: 50,
                frameHeight: 50,
                //startFrame:10,
                //endFrame: 65
            },
        });

        this.load.spritesheet({
            key: "DERexplosivos",
            url: "DERexplosivos.png",
            frameConfig: {
                frameWidth: 50,
                frameHeight: 50,
                //startFrame:10,
                //endFrame: 65
            },
        });
        this.load.spritesheet({
            key: "IZQexplosivos",
            url: "IZQexplosivos.png",
            frameConfig: {
                frameWidth: 50,
                frameHeight: 50,
                //startFrame:10,
                //endFrame: 65
            },
        });
        this.load.spritesheet({
            key: "prueba",
            url: "prueba.png",
            frameConfig: {
                frameWidth: 170,
                frameHeight: 170,
                //startFrame:10,
                //endFrame: 65
            },
        });

        this.load.spritesheet({
            key: "explocion",
            url: "explocion.png",
            frameConfig: {
                frameWidth: 265,
                frameHeight: 242,
                //startFrame:10,
                //endFrame: 65
            },
        });

        this.load.spritesheet({
            key: "prueba",
            url: "prueba.png",
            frameConfig: {
                frameWidth: 170,
                frameHeight: 170,
                //startFrame:10,
                //endFrame: 65
            },
        });

        let loadingBar = this.add.graphics({
            fillStyle: {
                color: 0xffffff,
            },
        });
        this.load.on("progress", (percent: number) => {
            loadingBar.fillRect(0, this.game.renderer.height / 2, this.game.renderer.width * percent, 50);
        });
        this.load.on("complete", () => {});
    }

    create() {
        this.scene.start(CST.SCENES.MENU);
    }
}
