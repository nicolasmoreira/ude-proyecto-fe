import { CST } from "../../CST";
import { Bala } from "./bala";
import * as WebSocketClient from "../services/web-socket-client";
import { GAME_EVENTS } from "../common/events";
export class Balas extends Phaser.Physics.Arcade.Group
{
    public idJugador:integer
    private idComponente:integer
    private notifyServer: boolean;
    constructor (scene,idJugador,balas)
    {
        super(scene.physics.world, scene);
        this.idJugador=idJugador
        //crear arreglo

        
        this.createMultiple({
            frameQuantity: balas,
            key: CST.IMAGENES.PROYECTIL,
            active: false,
            visible: false,
            classType: Bala
            
        });
    }

    public disparoAvion (x, y,rotacion,idJugador,altitudAlta,idComponente)
    {
        this.idComponente=idComponente
        let Jugador = idJugador
        let bala = this.getFirstDead(false);

        if (bala)
        {

            bala.fireAvion(x, y,rotacion,Jugador,altitudAlta,idComponente);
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
    public disparoArtilleria (x, y,rotacion,idJugador,altitudAlta)
    {
        let bala = this.getFirstDead(false);

        if (bala)
        {

            bala.fireArtilleria(x, y,rotacion,idJugador,altitudAlta);
        }
    }
}
