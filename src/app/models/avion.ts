export class Avion extends Phaser.Physics.Arcade.Sprite{
    this: any;
    hp: number;

    constructor(scene:Phaser.Scene,x:number,y:number,texture:string,frame?:string|number){
        super(scene,x,y,texture,frame);
        scene.sys.updateList.add(this);
        scene.sys.displayList.add(this);
        this.hp =5;


    }


}
