var avion: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
var avion2: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
var cursorkeys: { left: any; right: any; up: any; down: any; space?: Phaser.Input.Keyboard.Key; shift?: Phaser.Input.Keyboard.Key; };

import { CST } from "../CST";
export class PlayScene extends Phaser.Scene{
    constructor(){
        super({

            key: CST.SCENES.PLAY
        })
    }
    init(data: any){
        console.log(data);
        console.log("lo tengo")

    }

    preload(){

    }

    create(){



        this.add.image(0,0,CST.IMAGENES.FONDOPLAY).setOrigin(0).setDepth(0).setScale(1.05);
        this.add.image(500,400,CST.IMAGENES.BASE).setDepth(3);
        avion = this.physics.add.image(100,100,CST.IMAGENES.AVION).setDepth(2).setScale(0.5);
        avion2 = this.physics.add.image(100,500,CST.IMAGENES.AVION).setDepth(2).setScale(0.5);
        cursorkeys = this.input.keyboard.createCursorKeys();




    }
 


    update(){

        function chocaron(){
            console.log("putos!");
    }
        this.physics.add.overlap(avion,avion2,chocaron)
        avion.setVelocity(0)
        if (cursorkeys.left.isDown)
    {
        avion.setVelocityX(-100);
        avion.setRotation(-1.413717);

    }
    else if (cursorkeys.right.isDown)
    {
        avion.setVelocityX(100);
        avion.setRotation(1.413717);
    }

    if (cursorkeys.up.isDown)
    {
        avion.setVelocityY(-100);
        avion.setRotation(0);
    }
    else if (cursorkeys.down.isDown)
    {
        avion.setVelocityY(100);
        avion.setRotation(2.827433);
    }

    }


}
