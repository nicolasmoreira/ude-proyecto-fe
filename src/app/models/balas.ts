import { CST } from "../../CST";
import { Bala } from "./bala";

export class Balas extends Phaser.Physics.Arcade.Group
{
    constructor (scene)
    {
        super(scene.physics.world, scene);

        this.createMultiple({
            frameQuantity: 3,
            key: CST.IMAGENES.PROYECTIL,
            active: false,
            visible: false,
            classType: Bala
            
        });
    }

    public fireBullet (x, y,rotacion)
    {
        let bala = this.getFirstDead(false);

        if (bala)
        {

            bala.fire(x, y,rotacion);
        }
    }
}
