import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyCylinder } from './MyCylinder.js';
import { MyLeaf } from './MyLeaf.js';

export class MyStem extends CGFobject {
    constructor(scene, stacks, radius, color) {
        super(scene);
        this.stacks = stacks;
        this.radius = radius;
        this.color = color;
        this.BranchMaterial = new CGFappearance(this.scene);
        this.BranchMaterial.setAmbient(0.3, 0.3, 0.3, 1);
        this.BranchMaterial.setDiffuse(color[0], color[1], color[2], 1);
        this.BranchMaterial.setSpecular(0.5, 0.5, 0.5, 1);
        this.BranchMaterial.setShininess(10.0);
        this.stems = [];
        this.leafs = [];
        let inverted = false;
        for (let i = 0; i < stacks.length; i++) {
            this.stems.push(new MyCylinder(this.scene, stacks[i], radius, color));
            this.leafs.push(new MyLeaf(this.scene, 5, 0.2, color, 1.5, stacks[i], inverted));
            inverted = !inverted;
        }
        this.initBuffers();
    }
    display() {
        let angle = -10;
        let angle_diff = 0.2;
        let distance = 0;
        this.BranchMaterial.apply();
        this.scene.pushMatrix();
        this.stems[0].display();
        this.leafs[0].display();
        this.scene.popMatrix();
        distance += this.stacks[0];
        for (let i = 1; i < this.stacks.length - 1; i++) {
            this.scene.pushMatrix();
            this.scene.translate(angle_diff, 0, distance);
            this.scene.rotate(angle * Math.PI / 180, 0, 1, 0);
            this.stems[i].display();
            this.scene.popMatrix();
            this.scene.pushMatrix();
            this.scene.translate(0, 0, distance);
            this.leafs[i].display();
            this.scene.popMatrix();
            angle = -angle;
            angle_diff = -angle_diff;
            distance += this.stacks[i];
        }
        this.scene.pushMatrix();
        this.scene.translate(angle_diff, 0, distance);
        this.stems[this.stems.length - 1].display();
        this.scene.popMatrix();
    }
}