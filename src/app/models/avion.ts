export class Avion extends Phaser.Physics.Arcade.Sprite{
    private id;
    private hp: number;
    private vision: Phaser.GameObjects.Sprite;
    private spriteLateral: Phaser.GameObjects.Sprite;

    constructor(scene:Phaser.Scene,x:number,y:number,texture:string,frame?:string|number){
        super(scene,x,y,texture,frame);
        scene.sys.updateList.add(this);
        scene.sys.displayList.add(this);
        this.hp =5;


    }

    public create()
    {

    }

    public preUpdate()
    {

    }
}
