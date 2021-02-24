import CONFIG from "../common/config";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../../app/common/events";
import { Componente } from "./componente";

export class Avion extends Componente implements Synchronizable, Colisionable {
    private altitudAlta: boolean;
    private tieneBomba: boolean;
    public barraCombustible: number;
    private rangoDisparo: number;
    private enfocado: boolean;
    private spriteLateral: Phaser.GameObjects.Sprite;
    private cursorKeys: Phaser.Types.Input.Keyboard.CursorKeys;
    private semueve: boolean
    private cono:Phaser.GameObjects.Sprite
    private hola: { setAngularVelocity: () => void; };
    

    constructor(
        scene: Phaser.Scene,
        idComponente: integer,
        tipoComponente: string,
        ubicacionX: integer,
        ubicacionY: integer,
        rotacion: number,
        vida: integer,
        sprite: string,
        frame: number,
        sonido: string
    ) {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido, frame);
        this.altitudAlta=false;
        this.barraCombustible=100
        this.vida=100
        this.scene.sys.updateList.add(this);
        this.scene.sys.displayList.add(this);
        this.setData("speed", 200);
        this.cursorKeys = this.scene.input.keyboard.createCursorKeys();
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, Phaser.Physics.Arcade.DYNAMIC_BODY);
    
        //this.setImmovable(true)//esto es para que solo podamos mover nosotros el objeto//ESTO DEBERIA ANDAR Y NO ANDA
        //usar this.body para ajustar la hitbox
        //this.body.setCollideWorldBounds() ESTO DEBERIA ANDAR Y NO ANDA
        this.setCircle(200, -100, -100);

        this.semueve=false;

       
        WebSocketClient.addObjecthandler(GAME_EVENTS.MOVIMIENTO_AVION, this.updateLocalPosition);
        //this.scene.matter.world.on('colision',this.collisionHandler) //explota por world
    }
    collisionHandler(arg0: string, collisionHandler: any) {
        throw new Error("Method not implemented.");
    }
    create(){
        this.scene.anims.create({
            key: "volar",
            frameRate: 4,
            repeat: -1,
            frames: this.scene.anims.generateFrameNumbers("avion", {
                frames: [11, 12, 13],
            }),
        });


    }
    //set
    public bajarvida(x: number)
    {
        this.vida = this.vida- x;
    }
    public setVida(x: number) {
        this.vida = x;
    }
    public getvida(){
        return this.vida

    }
    public getCombustible(){
        return this.barraCombustible
    }
    public setCombustible(x:number){
        this.barraCombustible=x
    }
    public setAltitud(x:boolean)
    {
        this.altitudAlta=x;
    }
    public sinNafta(){
        if(this.barraCombustible<0)
            return true
    }
    public getAltura(){
        return this.altitudAlta
    }
    public destruir(){
        if(this.vida <0  || this.vida==0)
        {
            this.vida=0
            return true
        }
    }
    public getRotation(){
        return this.rotation
    }
    
    move(x, y) {
        if (Math.abs(x) > 0) {
            //se mueve verticalmente
            this.anims.play("volar", true);
        } //se mueve horizontalmente
        else {
            if (Math.abs(y) > 0) {
                this.anims.play("volar", true);
            } else {
                this.anims.stop();
            }
        }

        this.setVelocity(x * CONFIG.FLY_SPEED, y * CONFIG.FLY_SPEED);
    }
    
    

    preUpdate() {
        
        // let direccion = {x:0,y:0 }
        //console.log(this.barraCombustible)
        if(this.semueve==true)
        {
            if(this.altitudAlta==false)
        {
           // this.setScale(0.3)
           this.barraCombustible= this.barraCombustible-0.0277
        }
        else
        {
            //this.setScale(0.5)
            this.barraCombustible= this.barraCombustible-0.0555
            
        }

        }
        
        
        /*if(this.barraCombustible==0)
            this.destroy()*/
        if (this.cursorKeys.left.isDown) {
            this.semueve=true
            if(this.altitudAlta==true)
            {
                //this.setVelocityX(-CONFIG.FLY_SPEED)
                
               // this.scene.physics.velocityFromRotation(this.rotation,100,this.body.velocity)
                
                this.move(-1, 0);
                this.setScale(0.5)
            }
            
            
            
            
            else
            {
                this.move(-2, 0);
                this.setScale(0.3)
            }
               
            this.setAngle(180);
        }

        if (this.cursorKeys.right.isDown) {
            this.semueve=true
            if(this.altitudAlta==true)
            {
                this.move(1, 0);
               //this.setVelocityX(CONFIG.FLY_SPEED)
                this.setScale(0.5)
            }
                
            else
            {
                this.setScale(0.3)
                this.move(2,0)
            }
              
            this.setAngle(0);
        }

        if (this.cursorKeys.up.isDown) {
            this.semueve=true
            if(this.altitudAlta==true)
            {
                //this.setVelocityY(-CONFIG.FLY_SPEED)
                this.move(0, -1);
                this.setScale(0.5)
            }
                
            else
            {   
    
                this.move(0, -2);
                this.setScale(0.3)
            }
                 
            this.setAngle(-90);
        }
        if (this.cursorKeys.down.isDown) {
            this.semueve=true
            if(this.altitudAlta==true)
            {
               // this.setVelocityY(CONFIG.FLY_SPEED)
                this.setScale(0.5)
                this.move(0, 1);
            }
                
            else
               
                {

                    this.move(0, 2);
                    this.setScale(0.3)
                }
            this.setAngle(90);
        }

        if(this.cursorKeys.left.isDown && this.cursorKeys.up.isDown)
        {

        }
        
        if (this.scene.input.keyboard.checkDown(this.cursorKeys.space,600)) {
            this.altitudAlta = !this.altitudAlta;
            console.log(this.altitudAlta)
        }

        this.notifyPosition();
    }



    public updateLocalPosition = (data): void => {
        //if (this.getData('nick') === data.nick && this.getData('id') === data.idComponente) {
        if (this.idComponente=== data.idComponente) {
        this.setX(data.ubicacionX);
        this.setY(data.ubicacionY);
        this.setRotation(data.rotacion);
        this.setVida(data.vida);
        this.setCombustible(data.barraCombustible)
        this.setAltitud(data.altitudAlta)
        }
    };

    public notifyPosition(): void {
        WebSocketClient.notifyServer(GAME_EVENTS.MOVIMIENTO_AVION, {
            idComponente: this.idComponente,
            tipoComponente: "avion",
            ubicacionX: this.x,
            ubicacionY: this.y,
            rotacion: this.rotation,
            vida: this.vida,
            sprite: "ASDADASDAD",
            sonido: "ASDADASDAD",
            altitudAlta: this.altitudAlta,
            tieneBomba: false,
            barraCombustible: this.barraCombustible,
            rangoDisparo: 100,
            enfocado: true,
        });
    }

    public handleCollision(_event: Phaser.Physics.Matter.Events.CollisionStartEvent, bodyA: any, bodyB: any): void {
        if (bodyA.GameObject && bodyB.GameObject) {
            this.scene.matter.world.removeListener("colision", this.handleCollision);
        }
    }
}
