import { CGFobject } from '../lib/CGF.js';
import { MyFlower } from "./flower/MyFlower.js";

let petalColors = [
    [1, 0, 0], // Red
    [1, 1, 0], // Yellow
    [0, 0, 1], // Blue
    [1, 0.5, 0], // Orange
    [0.5, 0, 0.5], // Purple
    [1, 1, 1], // White
];

let greenShades = [
    [0, 0.7, 0], // Medium Light Green
    [0, 0.9, 0], // Light Green
    [0, 0.5, 0], // Medium Green
    [0, 0.6, 0], // Medium Light Green
    [0, 0.7, 0], // Light Green
    [0, 0.8, 0], // Very Light Green
    [0, 0.9, 0], // Extremely Light Green
    [0, 1.0, 0], // Pure Green
];


function getRandomColor(colorArray) {
    let index = Math.floor(Math.random() * colorArray.length);
    return colorArray[index];
}
function getRandomFlowerAttributes() {
    let outer_radius = Math.random() * (7 - 3) + 3; // Random number between 3 and 7
    let petal_count = Math.random() * (6 - 1) + 1;
    let petal_color = getRandomColor(petalColors); // Assuming getRandomColor is a function that returns a random color
    let receptacle_radius = Math.random() * (2 - 1.5) + 1.5; // Random number between 0 and 5
    let receptacle_color = getRandomColor(greenShades);
    let stem_stacks = [8];
    let stem_total = 8;
    let random_stem = 0;
    let iterations = Math.floor(Math.random() * (5 - 2)) + 2; // Random number between 3 and 5
    for (let i = 0; i < iterations; i++) {
        let random_stem = Math.floor(Math.random() * (6 - 2)) + 2;
        stem_total += random_stem;
        stem_stacks.push(random_stem);
    }
    let stem_radius = Math.random() * (0.7 - 0.5) + 0.5; // Random number between 0 and 5
    let stem_color = getRandomColor(greenShades);
    let leaf_color = getRandomColor(greenShades);
    return [outer_radius, petal_count, petal_color, receptacle_radius, receptacle_color, stem_stacks, stem_total, stem_radius, stem_color, leaf_color];
}

export class MyGarden extends CGFobject {
    constructor(scene) {
        super(scene);

        this.flowers = [];
        for (let i = 0; i < 50; i++) {
            let [outer_radius, petal_count, petal_color, receptacle_radius, receptacle_color, stem_stacks, stem_total, stem_radius, stem_color, leaf_color] = getRandomFlowerAttributes();

            this.flowers.push(new MyFlower(this.scene, outer_radius, petal_count, petal_color, receptacle_radius, receptacle_color, stem_stacks, stem_total, stem_radius, stem_color, leaf_color));
        }
    }

    display() {
        let distance = 0;
        for (let i = 0; i < this.flowers.length; i++) {
            this.scene.pushMatrix();
            this.scene.rotate(Math.PI / 2, 1, 0, 0);
            this.scene.translate((i % 5) * 15, distance, -this.flowers[i].stem_total);
            this.flowers[i].display();
            this.scene.popMatrix();
            if (i % 5 === 4) {
                distance += 15;
            }
        }
    }
}

