import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';
import { MyTriangle } from "./MyTriangle.js";
import { MyCylinder } from "./MyCylinder.js";

export class MyLeaf extends CGFobject {
    constructor(scene, stacks, radius, color, leaf_height, stem_height, invert = false) {
        super(scene);
        this.stacks = stacks;
        this.radius = radius;
        this.color = color;
        this.leaf_height = leaf_height;
        this.stem_height = stem_height;
        this.invert = invert;
        this.triangle1 = new MyTriangle(this.scene, leaf_height);
        this.triangle2 = new MyTriangle(this.scene, leaf_height);
        this.cylinder = new MyCylinder(this.scene, this.stacks, this.radius, this.color);
        this.LeafMaterial = new CGFappearance(this.scene);
        this.LeafTexture = new CGFtexture(this.scene, "./images/leaf.jpg");
        this.LeafMaterial.setTexture(this.LeafTexture);
        this.LeafMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.LeafMaterial.setAmbient(0.3, 0.3, 0.3, 1);
        this.LeafMaterial.setDiffuse(color[0], color[1], color[2], 1);
        this.LeafMaterial.setSpecular(0.5, 0.5, 0.5, 1);
        this.LeafMaterial.setShininess(10.0);
    }

    display() {
        if (!this.invert) {
            this.scene.pushMatrix();
            this.scene.rotate(Math.PI / 2, 0, 1, 0);
            this.scene.translate(-this.stem_height, 0, 0);
            this.cylinder.display();
            this.scene.popMatrix();
            this.scene.pushMatrix();
            this.LeafMaterial.apply();
            this.scene.rotate(Math.PI / 2, 1, 0, 0);
            this.scene.translate(3, this.stem_height, 0);
            this.triangle1.display();
            this.scene.popMatrix();
            this.scene.pushMatrix();
            this.LeafMaterial.apply();
            this.scene.rotate(Math.PI, 0, 1, 0);
            this.scene.rotate(Math.PI / 2, 1, 0, 0);
            this.scene.translate(-1.5, -this.stem_height, 0);
            this.triangle2.display();
            this.scene.popMatrix();

        } else {
            this.LeafMaterial.apply();
            this.scene.pushMatrix();
            this.scene.rotate(Math.PI / 2, 0, 1, 0);
            this.scene.translate(-this.stem_height, 0, 0);
            this.scene.scale(1, 1, -1);
            this.cylinder.display();
            this.scene.popMatrix();
            this.scene.pushMatrix();
            this.LeafMaterial.apply();
            this.scene.rotate(Math.PI / 2, 1, 0, 0);
            this.scene.translate(-3, this.stem_height, 0);
            this.triangle1.display();
            this.scene.popMatrix();
            this.scene.pushMatrix();
            this.LeafMaterial.apply();
            this.scene.rotate(Math.PI, 0, 1, 0);
            this.scene.rotate(Math.PI / 2, 1, 0, 0);
            this.scene.translate(+1.5, -this.stem_height, 0);
            this.triangle2.display();
            this.scene.popMatrix();
        }
    }
}