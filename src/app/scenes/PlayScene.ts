import { CST } from "../../CST";
import { Avion } from "../models/avion";
import { Defensa } from "../models/defensa";
import { Proyectil } from "../models/proyectil";
import * as WebSocketClient from "../services/web-socket-client";

export class PlayScene extends Phaser.Scene{
    public avion:Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    public aviontest: Avion;
    public defensatest: Defensa;
    public avion2: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    public base: Phaser.GameObjects.Image;
    public proyectil: Proyectil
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
    
    preload() { }
    
    async create(){
        this.proyectil= new Proyectil(this,5,"proyectil",100,100,0,10,"la foto de la bala","el sonido de la bala","municion",100)
        this.add.image(0,0,CST.IMAGENES.FONDOPLAY).setOrigin(0).setDepth(0).setScale(1.05);
        this.base= this.add.image(200,400,CST.IMAGENES.BASE).setDepth(3).setScale(0.85).setAngle(90).setFlipX(true);
        this.base2= this.add.image(1800,400,CST.IMAGENES.BASE).setDepth(3).setScale(0.85).setAngle(90);
        this.aviontest = new Avion(this,1,"avion",500,500,0,5,"avion",12,"sonido").setScale(0.5);
        this.aviontest.anims.play("volar");
        this.defensatest = new Defensa(this,2,"artilleria",800,200,0,10,CST.IMAGENES.ARTILLERIA,"JUAS","Artilleria",10,5,this.proyectil,"la artilleria de costado").setScale(0.4)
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

        await WebSocketClient.initWebSocket();  
    }
 
    update(time:number,delta:number){//delta 16.666 a 60fps
        this.physics.collide(this.aviontest,this.defensatest,function (aviontest, artilleria) {
            aviontest.destroy()
        }) 
    }
}
