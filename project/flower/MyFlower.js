import { CGFobject } from '../../lib/CGF.js';
import { MyPetal } from './MyPetal.js';
import { MyReceptacle } from './MyReceptacle.js';
import { MyStem } from './MyStem.js';

export class MyFlower extends CGFobject {
    constructor(scene, outer_radius, petal_count, petal_color, receptacle_radius, receptacle_color, stem_stacks, stem_total, stem_radius, stem_color) {
        super(scene);
        this.outer_radius = outer_radius;
        this.petal_count = petal_count;
        this.petal_color = petal_color;
        this.receptacle_radius = receptacle_radius;
        this.receptacle_color = receptacle_color;
        this.stem_stacks = stem_stacks;
        this.stem_radius = stem_radius;
        this.stem_color = stem_color;
        this.petal_height = outer_radius - receptacle_radius;
        this.stem_total = stem_total;

        this.petals = [];
        for (let i = 0; i < petal_count; i++) {
            let minAngle = 20 * Math.PI / 180;
            let maxAngle = 60 * Math.PI / 180;
            let petal_angle = Math.random() * (maxAngle - minAngle) + minAngle;
            this.petals.push(new MyPetal(this.scene, this.petal_height, petal_angle, petal_color));
        }

        this.receptacle = new MyReceptacle(this.scene, receptacle_radius, receptacle_color);
        this.stem = new MyStem(this.scene, stem_stacks, stem_radius, stem_color);

    }

    display() {
        this.scene.pushMatrix();
        this.stem.display();
        this.scene.popMatrix();


        // Display the receptacle
        this.scene.pushMatrix();
        this.receptacle.display();
        this.scene.popMatrix();

        for (let i = 0; i < this.petals.length; i++) {
            this.scene.pushMatrix();
            if (this.petals.length % 2 == 0) {
                this.scene.rotate(i * 2 * Math.PI / this.petals.length + Math.PI / 6, 0, 1, 0);
            }
            else {
                this.scene.rotate(i * 2 * Math.PI / this.petals.length + Math.PI / 6, 0, 1, 0);
            }
            this.scene.rotate(5 * Math.PI / 180, 1, 0, 0);
            this.scene.translate(0, 0, this.receptacle_radius + this.petal_height / 2);
            this.petals[i].display();
            this.scene.popMatrix();
        }

    }
}