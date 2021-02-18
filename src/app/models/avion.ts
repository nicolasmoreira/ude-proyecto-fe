import { Physics } from "phaser";
import CONFIG from "../common/config";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from '../../app/common/events';

export class Avion extends Phaser.Physics.Arcade.Sprite {
    private id;
    public hp: number;
    private vision: Phaser.GameObjects.Sprite;
    private spriteLateral: Phaser.GameObjects.Sprite;
    private cursorKeys: Phaser.Types.Input.Keyboard.CursorKeys;
    private alto = false;

    constructor(scene:Phaser.Scene,x:number,y:number){
        super(scene,x,y,"avion",12);
        scene.sys.updateList.add(this);
        scene.sys.displayList.add(this);
        this.hp = 5;
        this.setData("speed", 200);
        this.cursorKeys = this.scene.input.keyboard.createCursorKeys();
        scene.add.existing(this);
        //fisica
        scene.physics.world.enableBody(this,Phaser.Physics.Arcade.DYNAMIC_BODY);
        //this.setImmovable(true)//esto es para que solo podamos mover nosotros el objeto//ESTO DEBERIA ANDAR Y NO ANDA
        
        
        //usar this.body para ajustar la hitbox
        //this.body.setCollideWorldBounds() ESTO DEBERIA ANDAR Y NO ANDA
        this.setCircle(200,-100,-100)


        
        scene.anims.create({
            key: "volar",
            frameRate: 4,
            repeat: -1,
            frames:scene.anims.generateFrameNumbers("avion",{
                frames: [11,12,13],
            })
            
        })
        
        WebSocketClient.addObjecthandler(GAME_EVENTS.MOVIMIENTO_AVION, this.moverAvionHandler);

        //this.scene.matter.world.on('colision',this.collisionHandler) explota por world
    }

    collisionHandler = (
        _event: Phaser.Physics.Matter.Events.CollisionStartEvent,
        bodyA: any,
        bodyB: any,

    ) => {
        if(bodyA.GameObject && bodyB.GameObject)
        {
            this.scene.matter.world.removeListener('colision',this.collisionHandler)
            console.log("chocaron")
        }
    }
   
    move(x,y){
        if(Math.abs(x) >0)//se mueve verticalmente
        {
            this.anims.play("volar",true);
        }
        else//se mueve horizontalmente
        {
            if(Math.abs(y)>0)
            {
                this.anims.play("volar",true);
            }
            else
            {
                this.anims.stop()
            }
            
        }
        
        this.setVelocity(x*CONFIG.FLY_SPEED,y*CONFIG.FLY_SPEED)            
    }

    public create()
    {
     

        
       
    }
//si cambio por UPDATE() andan als animaciones pero no se mueve
     preUpdate()
    {        
       // let direccion = {x:0,y:0 }
       

        
    
        if (this.cursorKeys.left.isDown)
        { 
           
           //if(this.alto=true)
            this.move(-1,0)
            this.setAngle(180)
            

        }
      
        

        if (this.cursorKeys.right.isDown)
        {   
           /* if(this.alto==true)
            {
                this.move(2,0)

            }*/
        
                this.move(1,0)
                this.setAngle(0)
                
            
            
           
        }
     
        
        if (this.cursorKeys.up.isDown)
    {  
        
        
        this.move(0,-1)
        this.setAngle(-90)

        
    
        
    }
  



        if (this.cursorKeys.down.isDown)
    {   
        this.move(0,1)
        this.setAngle(90)
        

    }
   
    if (this.cursorKeys.space.isDown)
    {
        this.alto=this.alto!
        console.log(this.alto)
    }

    WebSocketClient.notifyServer(GAME_EVENTS.MOVIMIENTO_AVION,
        {
            "idComponente": 1,
            "tipoComponente": "avion",
            "ubicacionX": this.x,
            "ubicacionY": this.y,	
            "rotacion": this.rotation,
            "vida": 100,
            "sprite": "ASDADASDAD",
            "sonido": "ASDADASDAD",
            "altitudAlta": false,
            "tieneBomba": false,
            "barraCombustible": 100,
            "rangoDisparo": 100,
            "enfocado": true
        });
        
    }


    moverAvionHandler = (data) => {
        //if (this.getData('nick') === data.nick && this.getData('id') === data.id) {
          this.x = data.ubicacionX;
          this.y = data.ubicacionY;
          this.setRotation(data.rotacion);
        //}
      }

    public sethp(x: number) {
        this.hp = x;
    }
    
}

