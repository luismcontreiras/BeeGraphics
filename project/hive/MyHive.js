import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';
import { MyCube } from './MyCube.js';
import { MyPrism } from './MyPrism.js';

/**
 * MyHive
 * @constructor
 * @param {MyScene} scene - Reference to MyScene object
 */
export class MyHive extends CGFobject {
    constructor(scene) {
        super(scene);
        this.cube = new MyCube(scene);
        this.prism = new MyPrism(scene);
        this.HiveMaterial = new CGFappearance(this.scene);
        this.HiveTexture = new CGFtexture(this.scene, "./images/eucalipt.jpg");
        this.HiveMaterial.setTexture(this.HiveTexture);
        this.HiveMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.HiveMaterial.setDiffuse(255, 255, 255, 1);
        this.HiveMaterial.setShininess(10.0);
        this.MetalMaterial = new CGFappearance(this.scene);
        this.MetalTexture = new CGFtexture(this.scene, "./images/metal.jpg");
        this.MetalMaterial.setTexture(this.MetalTexture);
        this.MetalMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.MetalMaterial.setDiffuse(255, 255, 255, 1);
        this.MetalMaterial.setShininess(10.0);
        this.BlackMaterial = new CGFappearance(this.scene);
        this.BlackTexture = new CGFtexture(this.scene, "./images/entrance.jpg");
        this.BlackMaterial.setTexture(this.BlackTexture);
        this.BlackMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.BlackMaterial.setDiffuse(255, 255, 255, 1);
        this.BlackMaterial.setShininess(10.0);
    }

    display() {

        // Display body cube
        this.scene.pushMatrix();
        this.HiveMaterial.apply();
        this.scene.scale(1, 1.5, 1);
        this.cube.display();
        this.scene.popMatrix();

        // Display entrance cube
        this.scene.pushMatrix();
        this.HiveMaterial.apply();
        this.scene.translate(0, -0.65, 0.55);
        this.scene.scale(0.9, 0.1, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.BlackMaterial.apply();
        this.scene.translate(0, -0.55, 0.451);
        this.scene.scale(0.9, 0.1, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        // Display top cube
        this.scene.pushMatrix();
        this.HiveMaterial.apply();
        this.scene.translate(0, 0.75, 0);
        this.scene.scale(1.1, 0.3, 1.1);
        this.cube.display();
        this.scene.popMatrix();

        // Display top metal cube
        this.scene.pushMatrix();
        this.MetalMaterial.apply();
        this.scene.translate(0, 0.9, 0);
        this.scene.scale(1.101, 0.01, 1.101);
        this.cube.display();
        this.scene.popMatrix();

        // Display left small handle
        this.scene.pushMatrix();
        this.HiveMaterial.apply();
        this.scene.translate(-0.6, 0.3, 0);
        this.scene.rotate(Math.PI / 8, 0, 0, 1);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.scale(0.7, 0.1, 0.7);
        this.prism.display();
        this.scene.popMatrix();

        // Display left handle
        this.scene.pushMatrix();
        this.HiveMaterial.apply();
        this.scene.translate(-0.6, -0.2, 0);
        this.scene.rotate(Math.PI / 8, 0, 0, 1);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.scale(0.9, 0.1, 0.7);
        this.prism.display();
        this.scene.popMatrix();

        // Display right small handle
        this.scene.pushMatrix();
        this.HiveMaterial.apply();
        this.scene.translate(0.6, 0.3, 0);
        this.scene.rotate(-Math.PI / 8, 0, 0, 1);
        this.scene.rotate(-Math.PI / 2, 0, 1, 0);
        this.scene.scale(0.7, 0.1, 0.7);
        this.prism.display();
        this.scene.popMatrix();

        // Display right handle
        this.scene.pushMatrix();
        this.HiveMaterial.apply();
        this.scene.translate(0.6, -0.2, 0);
        this.scene.rotate(-Math.PI / 8, 0, 0, 1);
        this.scene.rotate(-Math.PI / 2, 0, 1, 0);
        this.scene.scale(0.9, 0.1, 0.7);
        this.prism.display();
        this.scene.popMatrix();
    }
}