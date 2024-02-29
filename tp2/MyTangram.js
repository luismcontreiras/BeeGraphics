import { CGFobject } from '../lib/CGF.js';
import { MyDiamond } from "./MyDiamond.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
/**
 * MyTangram
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTangram extends CGFobject {
    constructor(scene) {
        super(scene);
        this.diamond = new MyDiamond(this.scene);
        this.triangle = new MyTriangle(this.scene);
        this.parallelogram = new MyParallelogram(this.scene);
        this.striangle = new MyTriangleSmall(this.scene);
        this.btriangle = new MyTriangleBig(this.scene);
    }
    display() {

        //diamond
        this.scene.pushMatrix()
        let transmatrix = [
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            1, -2, 0, 1
        ];
        this.scene.multMatrix(transmatrix)
        this.scene.setDiffuse(0, 255 / 255, 0, 0)
        this.diamond.display()
        this.scene.popMatrix()

        //triangle
        this.scene.pushMatrix()
        this.scene.translate(0, 2, 0)
        this.scene.setDiffuse(255 / 255, 153 / 255, 204 / 255, 0)
        this.scene.rotate(-90 * Math.PI / 180, 0, 0, 1)
        this.triangle.display()
        this.scene.popMatrix()

        //parallellogram
        this.scene.pushMatrix()
        this.scene.rotate(180 * Math.PI / 180, 0, 1, 0)
        this.scene.setDiffuse(1, 1, 0, 0)
        this.scene.translate(-1, -3, 0)
        this.parallelogram.display()
        this.scene.popMatrix()

        //small triangle 1
        this.scene.pushMatrix()
        this.scene.translate(-1, -2, 0)
        this.scene.setDiffuse(76 / 255, 0 / 255, 153 / 255, 0)
        this.striangle.display()
        this.scene.popMatrix()

        //small triangle 2
        this.scene.pushMatrix()
        this.scene.rotate(90 * Math.PI / 180, 0, 0, 1)
        this.scene.setDiffuse(1, 0, 0, 0)
        this.scene.translate(2, -1, 0)
        this.striangle.display()
        this.scene.popMatrix()

        //big triangle 1
        this.scene.pushMatrix()
        this.scene.rotate(90 * Math.PI / 180, 0, 0, 1)
        this.scene.setDiffuse(255 / 255, 128 / 255, 0 / 255, 0)
        this.btriangle.display()
        this.scene.popMatrix()

        //big triangle 2
        this.scene.pushMatrix()
        this.scene.rotate(-90 * Math.PI / 180, 0, 0, 1)
        this.scene.setDiffuse(0, 0, 1, 0)
        this.btriangle.display()
        this.scene.popMatrix()

    }
}