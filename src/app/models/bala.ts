import { CST } from "../../CST";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../common/events";
import CONFIG from "../common/config";
export class Bala extends Phaser.Physics.Arcade.Sprite
{
    public idJugador:integer
    private idComponente:integer
    private notifyServer: boolean;
    public altitudAlta:boolean
    public name ="bala"
    private tiempo:number
    constructor (scene,x,y,idComponente,idJugador)
    {
        super(scene,x,y,CST.IMAGENES.PROYECTIL);
        this.idJugador=idJugador
        this.idComponente=idComponente
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, Phaser.Physics.Arcade.DYNAMIC_BODY);
        this.tiempo=300
        this.visible=false
        this.active=false
        this.setScale(0.3)
        this.setDepth(10)

        
    }
    
    public disparoAvion (x, y,rotation,idJugador,altitudAlta)
    {
        let Jugador = idJugador
        if(this.active==false)
        { 
            this.idJugador=idJugador
            this.altitudAlta=altitudAlta
            this.tiempo=300
            this.body.reset(x, y);
            this.setActive(true);
            this.setVisible(true);
            this.setRotation(rotation)
            var desvio = Phaser.Math.Between(10, rotation-10);
            desvio=desvio/150
            this.scene.physics.velocityFromRotation(rotation+desvio, 6.5 * CONFIG.FLY_SPEED, this.body.velocity);

         }
  
    }

    public disparoArtilleria(x, y,xobj,yobj,rotation,)
     {  
        if(this.active==false)
        {
   
            this.altitudAlta=false
            this.body.reset(x, y);
            this.tiempo=1000
            this.setActive(true);
            this.setVisible(true);
            
            this.setRotation(rotation)
            var desvio = Phaser.Math.Between(-50, 50);
           // desvio=desvio
            this.scene.physics.moveTo(this,xobj+desvio,yobj+desvio, 3 * CONFIG.FLY_SPEED)
           
         }

     }
     preUpdate (time, delta)
     {
         //if(this.scene.physics.overlap(this))
        // super.preUpdate(time, delta);
         this.tiempo=this.tiempo-delta
         if (this.tiempo<0)
         {   this.x=2280
             this.y=1720
             this.setActive(false);
             this.setVisible(false);
             
             
         }
     }


    /*
    public updateLocalPosition = (data): void => {
        if (this.idComponente == data.idComponente) {
            //console.log("tro");
            this.setX(data.ubicacionX);
            this.setY(data.ubicacionY);
            this.setRotation(data.rotacion);
            this.setVida(data.vida);
            this.setBarraCombustible(data.barraCombustible);
            this.setAltitudAlta(data.altitudAlta);
            this.setTieneBomba(data.tieneBomba);
        }
    };

    public notifyPosition(): void {
        if (this.notifyServer) {
            WebSocketClient.notifyServer(GAME_EVENTS.MOVIMIENTO_AVION, {
                idJugador: this.idJugador,
                idComponente: this.idComponente,
                tipoComponente: this.tipoComponente,
                ubicacionX: this.x,
                ubicacionY: this.y,
                rotacion: this.rotation,
                vida: this.vida,
                sprite: this.sprite,
                sonido: this.sonido,
                altitudAlta: this.altitudAlta,
                tieneBomba: this.tieneBomba,
                barraCombustible: this.barraCombustible,
                rangoDisparo: this.rangoDisparo,
            });
        }
    }
    */
   

   
}
