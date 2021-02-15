export class Avion extends Phaser.Physics.Arcade.Sprite{
    private id;
    private hp: number;
    private vision: Phaser.GameObjects.Sprite;
    private spriteLateral: Phaser.GameObjects.Sprite;
    private cursorKeys: Phaser.Types.Input.Keyboard.CursorKeys;

    constructor(scene:Phaser.Scene,x:number,y:number,texture:string,frame?:string|number){
        super(scene,x,y,texture,frame);
        scene.sys.updateList.add(this);
        scene.sys.displayList.add(this);
        this.hp = 5;
        this.cursorKeys = this.scene.input.keyboard.createCursorKeys();
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, 0);
    }

    public create()
    {

    }

    public preUpdate()
    {        
        if (this.cursorKeys.left.isDown)
        { 
        //this.aviontest.x =this.aviontest.x -1
        //this.play("volar",true);
        this.setAngle(-180);
        
        //this.avion.setAccelerationY(0)
        //this.avion.setAccelerationX(-10000)
        //this.avion.setAngle(-90);
       //this.avion.setMaxVelocity(150);

        }

        if (this.cursorKeys.right.isDown)
        {   
        //this.aviontest.x =this.aviontest.x +1
        //this.aviontest.play("volar",true);
        this.setAngle(0);
        this.setVelocityX(100);
        //this.setAccelerationX(10000)
        //this.setAngle(90);
        //this.setMaxVelocity(150);
        }
        /*
        if (this.cursorkeys.up.isDown)
    {  // this.aviontest.y =this.aviontest.y -1
        this.aviontest.play("volar",true);
        this.aviontest.setAngle(-90);
        
    
        this.avion.setAccelerationX(0)
        this.avion.setAccelerationY(-10000)
        this.avion.setAngle(0);
        this.avion.setMaxVelocity(150);
        
    }
        if (this.cursorkeys.down.isDown)
    {   
        this.aviontest.setAccelerationX(100);
       // this.aviontest.y =this.aviontest.y +1
        this.aviontest.play("volar",true);
        this.aviontest.setAngle(90);
        this.avion.setAccelerationX(0)
        this.avion.setAccelerationY(10000)
        this.avion.setAngle(180);
        this.avion.setMaxVelocity(150);
    }
        */
    }
    
}
