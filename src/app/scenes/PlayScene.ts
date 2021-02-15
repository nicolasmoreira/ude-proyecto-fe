import { CST } from "../../CST";
import { Avion } from "../models/avion";
export class PlayScene extends Phaser.Scene{
    public avion:Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    public aviontest: Avion;
    public avion2: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    public base: Phaser.GameObjects.Image;
    public base2: Phaser.GameObjects.Image;
    private fog: Phaser.GameObjects.Rectangle;
    public cursorkeys: { left: any; right: any; up: any; down: any; space?: Phaser.Input.Keyboard.Key; shift?: Phaser.Input.Keyboard.Key; };
    constructor(){
        super({

            key: CST.SCENES.PLAY
        });

        
    }
    init(data: any){
        console.log(data);
        console.log("lo tengo")

    }
    
    preload(){

    }

        
        
        
    
    create(){

        
        
        

        this.add.image(0,0,CST.IMAGENES.FONDOPLAY).setOrigin(0).setDepth(0).setScale(1.05);
        this.base= this.add.image(200,400,CST.IMAGENES.BASE).setDepth(3).setScale(0.85).setAngle(90).setFlipX(true);
        this.base2= this.add.image(1800,400,CST.IMAGENES.BASE).setDepth(3).setScale(0.85).setAngle(90);
        
        this.aviontest = new Avion(this,500,500,"avion",12);
        this.anims.create({
            key: "volar",
            frameRate: 4,
            repeat: -1,
            frames:this.anims.generateFrameNumbers("avion",{
                frames: [11,12,13],
            })
            
        })
        ///this.avion = this.physics.add.image(100,100,CST.IMAGENES.AVION).setDepth(2).setScale(0.5);
        //this.avion.setCollideWorldBounds();
        //this.avion2 = this.physics.add.image(300,300,CST.IMAGENES.AVION).setDepth(2).setScale(0.5);
        //this.avion2.setCollideWorldBounds();
       
        this.cursorkeys = this.input.keyboard.createCursorKeys();
        this.add.image(800,200,CST.IMAGENES.ARTILLERIA).setScale(0.25).setFlipX(true);
        this.add.image(800,400,CST.IMAGENES.ARTILLERIA).setScale(0.25).setFlipX(true);
        this.add.image(800,600,CST.IMAGENES.ARTILLERIA).setScale(0.25).setFlipX(true);
        this.add.image(800,800,CST.IMAGENES.ARTILLERIA).setScale(0.25).setFlipX(true);
        this.add.image(800,1000,CST.IMAGENES.ARTILLERIA).setScale(0.25).setFlipX(true);
        this.add.image(1200,200,CST.IMAGENES.ARTILLERIA).setScale(0.25);
        this.add.image(1200,400,CST.IMAGENES.ARTILLERIA).setScale(0.25);
        this.add.image(1200,600,CST.IMAGENES.ARTILLERIA).setScale(0.25);
        this.add.image(1200,800,CST.IMAGENES.ARTILLERIA).setScale(0.25);
        this.add.image(1200,1000,CST.IMAGENES.ARTILLERIA).setScale(0.25);
        this.physics.world.setBounds(0, 0,1920,1080);
        this.physics.world.setBoundsCollision()


        



    }
 


    update(){
        //this.aviontest.anims.stop();
        
        //this.physics.add.collider(this.avion,this.avion2,function(avion,avion2){
        
       //        avion2.destroy()

       // })
        //this.avion.setVelocity(0)
    
        /*if (this.cursorkeys.left.isDown)
    { 
        //this.aviontest.x =this.aviontest.x -1
        //this.aviontest.play("volar",true);
        //this.aviontest.setAngle(-180);
        
        this.avion.setAccelerationY(0)
        this.avion.setAccelerationX(-10000)
        this.avion.setAngle(-90);
        this.avion.setMaxVelocity(150);

    }
        if (this.cursorkeys.right.isDown)
    {   //this.aviontest.x =this.aviontest.x +1
        //this.aviontest.play("volar",true);
        //this.aviontest.setAngle(0);
        
        this.avion.setAccelerationY(0)
        this.avion.setAccelerationX(10000)
        this.avion.setAngle(90);
        this.avion.setMaxVelocity(150);
    }

        if (this.cursorkeys.up.isDown)
    {   //this.aviontest.y =this.aviontest.y -1
        //this.aviontest.play("volar",true);
        //this.aviontest.setAngle(-90);
        
    
        this.avion.setAccelerationX(0)
        this.avion.setAccelerationY(-10000)
        this.avion.setAngle(0);
        this.avion.setMaxVelocity(150);
        
    }
        if (this.cursorkeys.down.isDown)
    {   
        //this.aviontest.setAccelerationX(100);
        //this.aviontest.y =this.aviontest.y +1
        //this.aviontest.play("volar",true);
       // this.aviontest.setAngle(90);
        this.avion.setAccelerationX(0)
        this.avion.setAccelerationY(10000)
        this.avion.setAngle(180);
        this.avion.setMaxVelocity(150);
    }*/

    }


}
