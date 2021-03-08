import { CST } from "../../CST";
import CONFIG from "../common/config";

class LateralScene extends Phaser.Scene {
    public combustible;
    public vida;
    public tieneBomba;
    constructor() {
        super({
            key: CST.SCENES.LateralScene,
        });
    }
    init(data: any) {
        this.combustible = data.barraCombustible;
        this.vida = data.vida;
        this.tieneBomba = data.tieneBomba;
    }

    create() {
        this.add.text(10, 10, "Combustible restante " + this.combustible, {
            font: "16pt Arial",
        });
        this.add.text(10, 40, "Vida restante " + this.vida, {
            font: "16pt Arial",
        });
        if (this.tieneBomba) {
            this.add.text(10, 70, "Tiene bomba", {
                font: "16pt Arial",
            });
        } else {
            this.add.text(10, 70, "No tiene bomba", {
                font: "16pt Arial",
            });
        }
    }

    update() {}
}

export default LateralScene;
