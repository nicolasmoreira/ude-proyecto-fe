import { CST } from "../../CST";
import CONFIG from "../common/config";
export class Bala extends Phaser.Physics.Arcade.Sprite
{
    private tiempo =400
    public name ="bala"
    constructor (scene, x, y,rotation)
    {
        super(scene, x, y,CST.IMAGENES.PROYECTIL);

        
    }
    

    public fire (x, y,rotation)
    {
        this.body.reset(x, y);
        this.tiempo=400
        this.setScale(0.3)
        this.setActive(true);
        this.setVisible(true);
        this.setRotation(rotation)
        this.scene.physics.velocityFromRotation(rotation, 6.5 * CONFIG.FLY_SPEED, this.body.velocity);


            
     }

    preUpdate (time, delta)
    {
        if(this.scene.physics.overlap(this))
        super.preUpdate(time, delta);
        this.tiempo=this.tiempo-delta
        if (this.tiempo<0)
        {
            this.setActive(false);
            this.setVisible(false);
        }
    }
}
