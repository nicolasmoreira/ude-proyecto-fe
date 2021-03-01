import { CST } from "../../CST";
import { Bala } from "./bala";

export class Balas extends Phaser.Physics.Arcade.Group
{
    constructor (scene,idJugador,balas)
    {
        super(scene.physics.world, scene);

        this.createMultiple({
            frameQuantity: balas,
            key: CST.IMAGENES.PROYECTIL,
            active: false,
            visible: false,
            classType: Bala
            
        });
    }

    public disparoAvion (x, y,rotacion,idJugador,altitudAlta)
    {
        let bala = this.getFirstDead(false);

        if (bala)
        {

            bala.fireAvion(x, y,rotacion,idJugador,altitudAlta);
        }
    }

    
    public disparoArtilleria (x, y,rotacion,idJugador,altitudAlta)
    {
        let bala = this.getFirstDead(false);

        if (bala)
        {

            bala.fireArtilleria(x, y,rotacion,idJugador,altitudAlta);
        }
    }
}
