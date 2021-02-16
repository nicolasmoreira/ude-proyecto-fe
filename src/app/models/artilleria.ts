import { Physics } from "phaser";
export class Artilleria extends Phaser.Physics.Arcade.Sprite{
    private id;
    private vision: Phaser.GameObjects.Sprite;
    private spriteLateral: Phaser.GameObjects.Sprite;
    

    constructor(scene:Phaser.Scene,x:number,y:number,texture:string,frame?:string|number){
        super(scene,x,y,texture,frame);
        scene.sys.updateList.add(this);
        scene.sys.displayList.add(this);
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