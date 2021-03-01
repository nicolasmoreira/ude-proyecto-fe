import { Componente } from "./componente";
import { Proyectil } from "./proyectil";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../../app/common/events";
import CONFIG from "../common/config";
import { Balas } from "./Balas";

const TIPO_DEFENSA_TORRETA = "TORRETA";
const TIPO_DEFENSA_ARTILLERIA = "ARTILLERIA";

export class Defensa extends Componente implements Synchronizable
{
    protected tipoDefensa: string;
    protected rangoDisparo: number;
    protected demoraDesplazamiento: number;
    protected municion: Proyectil;
    protected spriteLateral: string;
    private cursorKeys: Phaser.Types.Input.Keyboard.CursorKeys;
    private alto = false;
    private idJugador=2;//LO PUSEA A FUEGO POR TESTIN
    private balas: Balas;
    public name= "artilleria";

    constructor
    (
        scene: Phaser.Scene,
        idComponente: integer,
        tipoComponente: string,
        ubicacionX: integer,
        ubicacionY: integer,
        rotacion: number,
        vida: integer,
        sprite: string,
        sonido: string,
        tipoDefensa: string,
        rangoDisparo: number,
        demoraDesplazamiento: number,
        municion: Proyectil,
        spriteLateral: string
    )

    


    {
        super(scene, idComponente, tipoComponente, ubicacionX, ubicacionY, rotacion, vida, sprite, sonido);
        this.tipoDefensa = tipoDefensa;
        this.rangoDisparo = rangoDisparo;
        this.demoraDesplazamiento = demoraDesplazamiento;
        this.municion = municion;
        this.spriteLateral = spriteLateral;
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, 0);
        this.setCircle(200, -100, -100);
        this.balas = new Balas(this.scene,2,1).setDepth(10);
        WebSocketClient.addObjecthandler(GAME_EVENTS.MOVIMIENTO_TORRETA, this.updateLocalPosition);
    }


    public getIdJugador()
    {
       // return this.idJugador
    }
    public updateLocalPosition = (data): void =>
    {
        //if (this.getData('nick') === data.nick && this.getData('id') === data.idComponente) {
        this.setX(data.ubicacionX);
        this.setY(data.ubicacionY);
        this.setRotation(data.rotacion);
        //}
    };


    public notifyPosition(): void 
    {
        //if(this.tipoDefensa==)
        WebSocketClient.notifyServer(GAME_EVENTS.MOVIMIENTO_TORRETA,
        {
            idComponente: this.idComponente,
            tipoComponente: this.tipoComponente,
            ubicacionX: this.x,
            ubicacionY: this.y,
            rotacion: this.rotation,
            vida: this.vida,
            sprite: this.sprite,
            sonido: this.sonido,
            tipoDefensa: this.tipoDefensa,
            rangoDisparo: this.rangoDisparo,
            demoraDesplazamiento: this.demoraDesplazamiento,
            municion: this.municion,
            spriteLateral: "ASDADASDAD"
        });
    }

    preUpdate()
    {

        var objectos= this.scene.physics.overlapCirc(this.x,this.y,100,true,false)
            objectos.forEach((ob)=> {
                
                if(ob.gameObject.name=="avion")
                {
                    //if(ob.gameObject.idJugador!=this.idJugador)
                    
                    console.log("te veo")
                    if(ob.gameObject.altitudAlta==false)
                    {
                        this.balas.disparoArtilleria(this.x,this.y,ob.gameObject.x,ob.gameObject.y,ob.gameObject.rotation)

                    }
                
                    
                        

                        
                    
    
                    
    
                }
                
                   
                    
                   
                        //console.log(ob)
                // if(ob.gameObject.type =="Bala")
            })
    }


    public handleCollision(_event: Phaser.Physics.Matter.Events.CollisionStartEvent, bodyA: any, bodyB: any): void 
    {
        if (bodyA.GameObject && bodyB.GameObject)
        {
            this.scene.matter.world.removeListener("colision", this.handleCollision);
        }
    }
}
