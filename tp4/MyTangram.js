import { CGFobject, CGFappearance } from '../lib/CGF.js';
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
        this.s1triangle = new MyTriangleSmall(this.scene, [0, 0.5, 0.25, 0.25, 0, 0]);
        this.s2triangle = new MyTriangleSmall(this.scene, [0.75, 0.75, 0.5, 0.5, 0.25, 0.75]);
        this.b1triangle = new MyTriangleBig(this.scene, [1, 1, 0.5, 0.5, 1, 0]);
        this.b2triangle = new MyTriangleBig(this.scene, [1, 0, 0.5, 0.5, 0, 0]);
        this.initMaterials();
    }
    initMaterials() {
        this.trianglePinkMaterial = new CGFappearance(this.scene);
        this.trianglePinkMaterial.setDiffuse(255 / 255, 153 / 255, 204 / 255, 0);
        this.trianglePinkMaterial.setAmbient(0, 0, 0, 1.0);
        this.trianglePinkMaterial.setSpecular(1, 0, 0, 1.0);
        this.trianglePinkMaterial.setShininess(10.0);

        this.paralellogramMaterial = new CGFappearance(this.scene);
        this.paralellogramMaterial.setAmbient(0, 0, 0, 1.0);
        this.paralellogramMaterial.setDiffuse(1, 1, 0, 0);
        this.paralellogramMaterial.setSpecular(1, 0, 0, 1.0);
        this.paralellogramMaterial.setShininess(10.0);

        this.trianglePurpleMaterial = new CGFappearance(this.scene);
        this.trianglePurpleMaterial.setAmbient(0, 0, 0, 1.0);
        this.trianglePurpleMaterial.setDiffuse(76 / 255, 0 / 255, 153 / 255, 0);
        this.trianglePurpleMaterial.setSpecular(1, 0, 0, 1.0);
        this.trianglePurpleMaterial.setShininess(10.0);

        this.triangleRedMaterial = new CGFappearance(this.scene);
        this.triangleRedMaterial.setAmbient(0, 0, 0, 1.0);
        this.triangleRedMaterial.setDiffuse(1, 0, 0, 0);
        this.triangleRedMaterial.setSpecular(1, 0, 0, 1.0);
        this.triangleRedMaterial.setShininess(10.0);

        this.triangleOrangeMaterial = new CGFappearance(this.scene);
        this.triangleOrangeMaterial.setAmbient(0, 0, 0, 1.0);
        this.triangleOrangeMaterial.setDiffuse(255 / 255, 128 / 255, 0 / 255, 0);
        this.triangleOrangeMaterial.setSpecular(1, 0, 0, 1.0);
        this.triangleOrangeMaterial.setShininess(10.0);

        this.triangleBlueMaterial = new CGFappearance(this.scene);
        this.triangleBlueMaterial.setAmbient(0, 0, 0, 1.0);
        this.triangleBlueMaterial.setDiffuse(0, 0, 1, 0);
        this.triangleBlueMaterial.setSpecular(1, 0, 0, 1.0);
        this.triangleBlueMaterial.setShininess(10.0);

        this.tMaterial = new CGFappearance(this.scene);
        this.tMaterial.setAmbient(0, 0, 0, 1.0);
        this.tMaterial.setSpecular(1, 0, 0, 1.0);
        this.tMaterial.setShininess(10.0);
        this.tMaterial.loadTexture('images/tangram-lines.png');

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
        this.tMaterial.apply();
        this.diamond.display()
        this.scene.popMatrix()

        //triangle
        this.scene.pushMatrix()
        this.scene.translate(0, 2, 0)
        this.scene.rotate(-90 * Math.PI / 180, 0, 0, 1)
        this.tMaterial.apply()
        this.triangle.display()
        this.scene.popMatrix()

        //parallellogram
        this.scene.pushMatrix()
        this.scene.rotate(180 * Math.PI / 180, 0, 1, 0)
        this.scene.translate(-1, -3, 0)
        this.tMaterial.apply()
        this.parallelogram.display()
        this.scene.popMatrix()

        //small triangle 1
        this.scene.pushMatrix()
        this.scene.translate(-1, -2, 0)
        this.tMaterial.apply()
        this.s1triangle.display()
        this.scene.popMatrix()

        //small triangle 2
        this.scene.pushMatrix()
        this.scene.rotate(90 * Math.PI / 180, 0, 0, 1)
        this.scene.translate(2, -1, 0)
        this.tMaterial.apply()
        this.s2triangle.display()
        this.scene.popMatrix()

        //big triangle 1
        this.scene.pushMatrix()
        this.scene.rotate(90 * Math.PI / 180, 0, 0, 1)
        this.tMaterial.apply()
        this.b1triangle.display()
        this.scene.popMatrix()

        //big triangle 2
        this.scene.pushMatrix()
        this.scene.rotate(-90 * Math.PI / 180, 0, 0, 1)
        this.tMaterial.apply()
        this.b2triangle.display()
        this.scene.popMatrix()

    }

    enableNormalViz() {
        this.diamond.enableNormalViz()
        this.triangle.enableNormalViz()
        this.btriangle.enableNormalViz()
        this.striangle.enableNormalViz()
        this.parallelogram.enableNormalViz()
    };

    disableNormalViz() {
        this.diamond.disableNormalViz()
        this.triangle.disableNormalViz()
        this.btriangle.disableNormalViz()
        this.striangle.disableNormalViz()
        this.parallelogram.disableNormalViz()
    };
}