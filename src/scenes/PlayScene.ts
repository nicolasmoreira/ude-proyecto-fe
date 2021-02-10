function chocaron(){
    console.log("holas!");
    
    
}


import { CST } from "../CST";
export class PlayScene extends Phaser.Scene{
    public avion: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    public avion2: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    public base: Phaser.GameObjects.Image;
    private fog: Phaser.GameObjects.Rectangle;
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
        this.base= this.add.image(500,400,CST.IMAGENES.BASE).setDepth(3);
        this.avion = this.physics.add.image(100,100,CST.IMAGENES.AVION).setDepth(2).setScale(0.5);
        this.avion.setCollideWorldBounds();
        this.avion2 = this.physics.add.image(300,300,CST.IMAGENES.AVION).setDepth(2).setScale(0.5);
        this.avion2.setCollideWorldBounds();
        
        this.cursorkeys = this.input.keyboard.createCursorKeys();
        this.add.image(600,500,CST.IMAGENES.ARTILLERIA).setScale(0.25);
        this.add.image(300,450,CST.IMAGENES.ARTILLERIA).setScale(0.25);
        this.add.image(500,500,CST.IMAGENES.ARTILLERIA).setScale(0.25);
        this.add.image(350,550,CST.IMAGENES.ARTILLERIA).setScale(0.25);
        this.add.image(200,450,CST.IMAGENES.ARTILLERIA).setScale(0.25);
        this.physics.world.setBounds(0, 0,800,600);
        this.physics.world.setBoundsCollision()


        



    }
 


    update(){

        this.physics.add.collider(this.avion,this.avion2,chocaron)
        this.avion.setVelocity(0)
    
        if (this.cursorkeys.left.isDown)
    {  
        this.avion.setAccelerationY(0)
        this.avion.setAccelerationX(-10000)
        this.avion.setRotation(-1.413717);
        this.avion.setMaxVelocity(150);

    }
        if (this.cursorkeys.right.isDown)
    {   
        this.avion.setAccelerationY(0)
        this.avion.setAccelerationX(10000)
        this.avion.setRotation(1.413717);
        this.avion.setMaxVelocity(150);
    }

        if (this.cursorkeys.up.isDown)
    {
        this.avion.setAccelerationX(0)
        this.avion.setAccelerationY(-10000)
        this.avion.setRotation(0);
        this.avion.setMaxVelocity(150);
    }
        if (this.cursorkeys.down.isDown)
    {
        this.avion.setAccelerationX(0)
        this.avion.setAccelerationY(10000)
        this.avion.setRotation(2.827433);
        this.avion.setMaxVelocity(150);
    }

    }


}
