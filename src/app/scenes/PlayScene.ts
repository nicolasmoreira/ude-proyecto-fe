import { CST } from "../../CST";
import { Avion } from "../models/avion";
import { Componente } from "../models/componente";
import { Defensa } from "../models/defensa";
import { Provision } from "../models/provision";
import { Proyectil } from "../models/proyectil";
import * as WebSocketClient from "../services/web-socket-client";

export class PlayScene extends Phaser.Scene {
    public avion: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    public aviontest: Avion;
    public artilleria1: Defensa;
    public combustible1: Provision;
    public explosivo1: Provision;
    public torreta1: Defensa;
    public combustible2: Provision;
    public explosivo2: Provision;
    public torreta2: Defensa;
    public proyectil: Proyectil;
    private fog: Phaser.GameObjects.Rectangle;
    private cono: Phaser.GameObjects.Sprite;
    public combustibleRestante: Phaser.GameObjects.Text;//deberia ir es lateral
    public vidarestante:Phaser.GameObjects.Text //deberia ir en lateral
    public cursorkeys: {
        left: any;
        right: any;
        up: any;
        down: any;
        space?: Phaser.Input.Keyboard.Key;
        shift?: Phaser.Input.Keyboard.Key;
    };
    constructor() {
        super({
            key: CST.SCENES.PLAY,
        });
    }
    init(data: any) {}

    preload() {}

    async create() {
        //this.cono=this.add.sprite(400,400,CST.IMAGENES.CONO).setDepth(10).setScale(0.4)
       
       this.combustibleRestante = this.add.text(10, 10, 'HOLA', { font: '32px Courier'}).setDepth(10);
        this.combustibleRestante.setFill('red')
        this.combustibleRestante.setBackgroundColor('black')
        this.vidarestante = this.add.text(10, 50, 'HOLA', { font: '32px Courier'}).setDepth(10);
        this.vidarestante.setFill('red')
        this.vidarestante.setBackgroundColor('black')
        this.proyectil = new Proyectil(
            this,
            5,
            "proyectil",
            100,
            100,
            0,
            10,
            "la foto de la bala",
            "el sonido de la bala",
            "municion",
            100
        );
        this.add.image(0, 0, CST.IMAGENES.FONDOPLAY).setOrigin(0).setDepth(0).setScale(1.05);
        this.combustible1 = new Provision(
            this,
            6,
            "provision",
            200,
            500,
            90,
            1,
            CST.IMAGENES.COMBUSTIBLE,
            "explosionSonido",
            "explosivo",
            1
        ).setScale(0.1);
        this.explosivo1 = new Provision(
            this,
            6,
            "provision",
            135,
            400,
            0,
            1,
            CST.IMAGENES.EXPLOSIVO,
            "explosion",
            "combustible",
            100
        )
            .setDepth(10)
            .setScale(0.38);
        this.torreta1 = new Defensa(
            this,
            2,
            "artilleria",
            200,
            400,
            0,
            10,
            CST.IMAGENES.TORRETA,
            "JUAS",
            "torreta",
            10,
            5,
            this.proyectil,
            "la torreta de costado"
        ).setScale(0.15);
        this.combustible2 = new Provision(
            this,
            6,
            "provision",
            1800,
            500,
            90,
            1,
            CST.IMAGENES.COMBUSTIBLE,
            "explosionSonido",
            "combustible",
            1
        ).setScale(0.1);
        this.explosivo2 = new Provision(
            this,
            6,
            "provision",
            1800,
            400,
            0,
            1,
            CST.IMAGENES.EXPLOSIVO,
            "explosion",
            "explosivo",
            100
        )
            .setDepth(10)
            .setScale(0.38);
        this.torreta2 = new Defensa(
            this,
            2,
            "artilleria",
            1735,
            400,
            0,
            10,
            CST.IMAGENES.TORRETA,
            "JUAS",
            "torreta",
            10,
            5,
            this.proyectil,
            "la torreta de costado"
        ).setScale(0.15);
        this.aviontest = new Avion(this, 1, "avion", 500, 500, 0, 5, "avion", 12, "sonido").setScale(0.3).setDepth(10);
        this.aviontest.setInteractive();

        this.aviontest.anims.play("volar");
        this.artilleria1 = new Defensa(
            this,
            2,
            "artilleria",
            1200,
            200,
            0,
            10,
            CST.IMAGENES.ARTILLERIA,
            "JUAS",
            "Artilleria",
            10,
            5,
            this.proyectil,
            "la artilleria de costado"
        ).setScale(0.3);
        this.add.image(800, 400, CST.IMAGENES.ARTILLERIA).setScale(0.3).setFlipX(true);
        this.add.image(600, 600, CST.IMAGENES.ARTILLERIA).setScale(0.3).setFlipX(true);
        this.add.image(500, 800, CST.IMAGENES.ARTILLERIA).setScale(0.3).setFlipX(true);
        this.add.image(950, 1000, CST.IMAGENES.ARTILLERIA).setScale(0.3).setFlipX(true);
        this.add.image(800, 200, CST.IMAGENES.ARTILLERIA).setScale(0.3).setFlipX(true);
        this.add.image(1200, 400, CST.IMAGENES.ARTILLERIA).setScale(0.3);
        this.add.image(1050, 600, CST.IMAGENES.ARTILLERIA).setScale(0.3);
        this.add.image(1350, 800, CST.IMAGENES.ARTILLERIA).setScale(0.3);
        this.add.image(1280, 1000, CST.IMAGENES.ARTILLERIA).setScale(0.3);
        this.add.image(135, 575, "avion",12).setScale(0.3)
        this.add.image(175, 575, "avion",12).setScale(0.3)
        this.add.image(215, 575, "avion",12).setScale(0.3)
        this.add.image(1840, 575, "avion",12).setScale(0.3).setAngle(180)
        this.add.image(1800, 575, "avion",12).setScale(0.3).setAngle(180)
        this.add.image(1760, 575, "avion",12).setScale(0.3).setAngle(180)
        this.add.image(1720, 575, "avion",12).setScale(0.3).setAngle(180)
        this.add.image(165, 475, CST.IMAGENES.BASE,12).setAngle(90).setScale(1.3)
        this.add.image(1770, 475, CST.IMAGENES.BASE,12).setAngle(90).setScale(1.3)
        //this.add.image(800, 400, CST.IMAGENES.ARTILLERIA).setScale(0.25).setFlipX(true);
        //this.add.image(800, 400, CST.IMAGENES.ARTILLERIA).setScale(0.25).setFlipX(true);
        this.physics.world.setBounds(0, 0, 1920, 1080);
        this.physics.world.setBoundsCollision();

        await WebSocketClient.initWebSocket();
    }

    update(time: number, delta: number) {
        //delta 16.666 a 60fps

        
    this.combustibleRestante.setText('Combustible Restante '+this.aviontest.getCombustible())
    this.vidarestante.setText('Vida Restante '+this.aviontest.getvida())
    if(this.aviontest.sinNafta( ))
        this.aviontest.destroy()
/*  intento de clicleable
    this.aviontest.on('pointerdown',function daniar(){
        this.aviontest.data.set("vida",this.aviontest.getData("vida")-1)
        if (this.aviontest.getData("vida") == 0)
        {
            this.aviontest.destroy()
        } 
    })
    */
  
        this.physics.overlap(this.aviontest, this.artilleria1, function (aviontest:Avion, artilleria) {
            if(aviontest.getAltura() == false)
            {
                aviontest.bajarvida(1)
                if(aviontest.destruir())
                    aviontest.destroy()
            }
                

        });
        
        this.physics.overlap(this.aviontest, this.combustible1, function (aviontest:Avion, combustible1b) {
            aviontest.setCombustible(100)
            
        });
        /*
        this.cono.x=this.aviontest.x +50
        this.cono.y=this.aviontest.y
        let rotacionactual=this.aviontest.getRotation()
        //console.log(rotacionactual)
        this.cono.setRotation(rotacionactual)
        */

    }

}
