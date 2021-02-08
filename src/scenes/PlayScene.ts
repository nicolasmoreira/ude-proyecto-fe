

import { CST } from "../CST";
export class PlayScene extends Phaser.Scene{
    public avion: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    public avion2: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    public cursorkeys: { left: any; right: any; up: any; down: any; space?: Phaser.Input.Keyboard.Key; shift?: Phaser.Input.Keyboard.Key; };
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
        this.avion = this.physics.add.image(100,100,CST.IMAGENES.AVION).setDepth(2).setScale(0.5);
        this.avion2 = this.physics.add.image(100,500,CST.IMAGENES.AVION).setDepth(2).setScale(0.5);
        this.cursorkeys = this.input.keyboard.createCursorKeys();




    }
 


    update(){

        function chocaron(){
            console.log("holas!");
    }
        this.physics.add.overlap(this.avion,this.avion2,chocaron)

        if (this.cursorkeys.left.isDown)
    {   
        this.avion.setAccelerationX(-100)
        this.avion.setRotation(-1.413717);

    }
    else if (this.cursorkeys.right.isDown)
    {
        this.avion.setAccelerationX(100)
        //this.avion.setVelocityX(100);
        this.avion.setRotation(1.413717);
    }

    if (this.cursorkeys.up.isDown)
    {
        this.avion.setAccelerationY(-100)
        //this.avion.setVelocityY(-100);
        this.avion.setRotation(0);
    }
    else if (this.cursorkeys.down.isDown)
    {
        this.avion.setAccelerationY(100)
        //this.avion.setVelocityY(100);
        this.avion.setRotation(2.827433);
    }

    }


}
