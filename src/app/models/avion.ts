import { Physics } from "phaser";

export class Avion extends Phaser.Physics.Arcade.Sprite{
    private id;
    public hp: number;
    private vision: Phaser.GameObjects.Sprite;
    private spriteLateral: Phaser.GameObjects.Sprite;
    private cursorKeys: Phaser.Types.Input.Keyboard.CursorKeys;

    constructor(scene:Phaser.Scene,x:number,y:number,texture:string,frame?:string|number){
        super(scene,x,y,texture,frame);
        scene.sys.updateList.add(this);
        scene.sys.displayList.add(this);
        this.hp = 5;
        this.setData("speed", 200);
        this.cursorKeys = this.scene.input.keyboard.createCursorKeys();
        this.scene.add.existing(this);
        this.scene.physics.world.enableBody(this, 0);
        this.setCircle(200,-100,-100)
        
    }
   

    public create()
    {
     
        this.anims.create({
            key: "volar",
            frameRate: 4,
            repeat: -1,
            frames:this.anims.generateFrameNumbers("avion",{
                frames: [11,12,13],
            })
            
        })

        
       
    }

    public preUpdate()
    {          
        this.setVelocity(0)

        
    
        if (this.cursorKeys.left.isDown)
        { 
        
        
            this.play("volar",true);
            this.body.velocity.x = -this.getData("speed");
            

        }

        if (this.cursorKeys.right.isDown)
        {   this.play("volar",true);
           
            this.body.velocity.x = this.getData("speed");
        }
        
        if (this.cursorKeys.up.isDown)
    {  
        this.play("volar",true);
        
        this.body.velocity.y =-this.getData("speed");

        
    
        
    }
        if (this.cursorKeys.down.isDown)
    {   this.play("volar",true);
        this.body.velocity.y = this.getData("speed");

    }
        
    }
    public sethp(x: number) {
        this.hp = x;
    }
    
}
