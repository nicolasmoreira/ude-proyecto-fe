import { Physics } from "phaser";
import { CST } from "../../CST";
export class Artilleria extends Phaser.Physics.Arcade.Sprite{
    private id;
    private vision: Phaser.GameObjects.Sprite;
    private spriteLateral: Phaser.GameObjects.Sprite;
    

    constructor(scene:Phaser.Scene,x:number,y:number){
        super(scene,x,y,CST.IMAGENES.ARTILLERIA);
        //scene.sys.updateList.add(this);
        //scene.sys.displayList.add(this);
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, 0);
        this.setCircle(200,-100,-100)


      
        
    }

   

    public create()
    {


    }

    public preUpdate()
    {

    }
}