import { CGFobject } from '../../lib/CGF.js';
import { MyPetal } from './MyPetal.js';
import { MyReceptacle } from './MyReceptacle.js';
import { MyStem } from './MyStem.js';

export class MyFlower extends CGFobject {
    constructor(scene) {
        super(scene);
        this.petal1 = new MyPetal(this.scene);
        this.petal2 = new MyPetal(this.scene);
        this.petal3 = new MyPetal(this.scene);
        this.petal4 = new MyPetal(this.scene);
        this.petal5 = new MyPetal(this.scene);
        this.petal6 = new MyPetal(this.scene);
        this.petal7 = new MyPetal(this.scene);
        this.receptacle = new MyReceptacle(this.scene, 3, 10, 10, false);
        this.stem = new MyStem(this.scene, 20, 20);
    }

    display() {
        // Display the stem
        this.scene.pushMatrix();
        this.stem.display();
        this.scene.popMatrix();

        // Display the receptacle
        this.scene.pushMatrix();
        this.receptacle.display();
        this.scene.popMatrix();

        // Display the petals
        const petals = [this.petal1, this.petal2, this.petal3, this.petal4, this.petal5, this.petal6, this.petal7];
        const angleBetweenPetals = 2 * Math.PI / petals.length; // Calculate the angle between each petal

        for (let i = 0; i < petals.length; i++) {
            this.scene.pushMatrix();
            this.scene.rotate(i * angleBetweenPetals, 0, 1, 0); // Rotate each petal by its corresponding angle
            this.scene.rotate(Math.PI / 2, 1, 0, 0); // Rotate 90 degrees around the x-axis
            this.scene.translate(0, -5, 0);
            petals[i].display();
            this.scene.popMatrix();
        }
    }
}