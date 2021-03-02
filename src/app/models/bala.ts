import { CST } from "../../CST";
import CONFIG from "../common/config";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../../app/common/events";
export class Bala extends Phaser.Physics.Arcade.Sprite
{
    private tiempo =400
    public idJugador:integer
    public name ="bala"
    public altitudAlta
    public idComponente: integer
    private notifyServer: boolean;
    private idbala =Phaser.Math.RandomXYZ
    private delay:boolean
    constructor (scene, x, y,rotation,idJugador)
    {
        super(scene, x, y,CST.IMAGENES.PROYECTIL);
        this.idJugador=idJugador
        this.delay=false

    //WebSocketClient.addObjecthandler(GAME_EVENTS.DISPARO_BALA, this.updateLocalPosition);
    }
    public notifyPosition(): void {
        if (this.notifyServer) {
            WebSocketClient.notifyServer(GAME_EVENTS.DISPARO_BALA, {
                idJugador: this.idJugador,
                ubicacionX: this.x,
                ubicacionY: this.y,
                tiempo :this.tiempo,
                name: this.name ,
                altitudAlta: this.altitudAlta,
                notifyServer: this.notifyServer,
                delay: this.delay,
                rotacion: this.rotation,
                
            });
        }
    }
    // precisamos solamente avisar la salida de la bala desde el avion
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
*/
    public fireAvion (x, y,rotation,idJugador,altitudAlta,idComponente)
    
    { 
        this.idJugador=idJugador
        this.idComponente=idComponente
        console.log(this.idComponente)
        this.altitudAlta=altitudAlta
        this.body.reset(x, y);
        this.tiempo=300
        this.setScale(0.3)
        this.setActive(true);
        this.setVisible(true);
        this.setRotation(rotation)
        var desvio = Phaser.Math.Between(10, rotation-10);
        desvio=desvio/150
        this.scene.physics.velocityFromRotation(rotation+desvio, 6.5 * CONFIG.FLY_SPEED, this.body.velocity);


       
     }
     public fireArtilleria(x, y,xobj,yobj,rotation,)
     {
         
       
        
        this.altitudAlta=false
        if(this.delay==false)
        {
        this.body.reset(x, y);
        this.tiempo=1000
        this.delay=true
        console.log(this.delay)
        this.setScale(0.3)
        this.setActive(true);
        this.setVisible(true);
        
        this.setRotation(rotation)
        var desvio = Phaser.Math.Between(-50, 50);
        desvio=desvio
        this.scene.physics.moveTo(this,xobj+desvio,yobj+desvio, 3 * CONFIG.FLY_SPEED)
        //this.scene.physics.velocityFromRotation((rotation), 6.5 * CONFIG.FLY_SPEED, this.body.velocity);

        }
        


     }

    



    preUpdate (time, delta)
    {
        if(this.scene.physics.overlap(this))
        super.preUpdate(time, delta);
        this.tiempo=this.tiempo-delta
        if (this.tiempo<0)
        {   this.x=2280
            this.y=1720
            this.setActive(false);
            this.setVisible(false);
            this.delay=false
            
        }

        this.notifyPosition()
        
        /*
        var objectos= this.scene.physics.overlapCirc(this.x,this.y,20,true,false)
        objectos.forEach((ob)=> {
            if(ob.gameObject.name=="avion")
            {  console.log(ob.gameObject.idJugador)
               // console.log("si")
                //console.log(this.idJugador)

                if(ob.gameObject.idJugador != this.idJugador)
                {
                    this.x=2280
                    this.y=1720
                    console.log("no")

                }
                
                
            }
    })*/
    }   
}
