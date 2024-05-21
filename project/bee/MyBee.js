import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';
import { MySphere } from '../MySphere.js';
import { MyEllipsoid } from '../bee/MyEllipsoid.js';
import { MyLeg } from '../bee/MyLeg.js';
import { MyPollen } from './MyPollen.js';


export class MyBee extends CGFobject {
    constructor(scene, x, y, z, orientation, velocity = 0, velocityVert = 0, garden) {
        super(scene);


        this.PollenMaterial = new CGFappearance(this.scene);
        this.PollenTexture = new CGFtexture(this.scene, "./images/pollen.jpg");
        this.PollenMaterial.setTexture(this.PollenTexture);
        this.PollenMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.PollenMaterial.setAmbient(0.3, 0.3, 0.3, 1);
        this.PollenMaterial.setDiffuse(1, 1, 1, 1);
        this.PollenMaterial.setSpecular(0.5, 0.5, 0.5, 1);
        this.PollenMaterial.setShininess(10.0);

        this.garden = garden;

        this.flowers = garden.getFlowers();

        this.beepollen = new MyPollen(this.scene, this.PollenMaterial);

        this.pollens = [];
        for (var i = 0; i < 5; i++) {
            this.pollens[i] = [];
            for (var j = 0; j < 5; j++) {
                this.pollens[i][j] = new MyPollen(this.scene, this.PollenMaterial, j * 20, this.flowers[i][j].stem_total, i * 20 + 2);
            }
        }

        this.beePolen = false;

        this.groundLevel = 0;
        this.descendMode = false;
        this.descendSpeed = 0.1;

        this.velocityVert = velocityVert;

        this.moveToHive = false;
        this.velocityToHive = 10;


        this.x = x;
        this.y = y;
        this.z = z;

        this.orientation = orientation;

        this.velocity = velocity;
        this.lastUpdateTime = 0;

        this.scaleFactor = 1;
        this.speedFactor = 1;

        this.headRadius = 0.4;
        this.eyeRadius = 0.1;

        this.thoraxRadiusX = 0.4;
        this.thoraxRadiusY = 0.3;
        this.thoraxRadiusZ = 0.3;

        this.abdomenRadiusX = 0.4;
        this.abdomenRadiusY = 0.4;
        this.abdomenRadiusZ = 0.6;

        this.wingWidth = 0.5;
        this.wingHeight = 0.3;


        // Animation variables

        this.flightTime = 0;
        this.wingFlapTime = 0;


        // Initialize bee parts
        this.initHead();
        this.initEyes();
        this.initThorax();
        this.initAbdomen();
        this.initWings();
        this.initAntennae();
        this.initLegs();
        this.initBeePollen();
        this.initHivePollen();
        //this.displayPolens();


        // Enable alpha blending for transparency
        this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);
        this.scene.gl.enable(this.scene.gl.BLEND);
    }




    initHead() {
        this.head = new MySphere(this.scene, this.headRadius, 20, 20);


        /* For Texture
        this.headMaterial = new CGFappearance(this.scene);
        this.headMaterial.setAmbient(0.8, 0.8, 0.8, 1.0); // Light gray ambient color
        this.headMaterial.setDiffuse(0.8, 0.8, 0.8, 1.0); // Light gray diffuse color
        this.headMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.headMaterial.setShininess(10.0); // Shininess level
        */

        // For Yellow
        this.headMaterial = new CGFappearance(this.scene);
        this.headMaterial.setAmbient(1.0, 0.8, 0.0, 1.0); // Orange-yellow ambient color
        this.headMaterial.setDiffuse(1.0, 0.8, 0.0, 1.0); // Orange-yellow diffuse color
        this.headMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.headMaterial.setShininess(10.0); // Shininess level

        /* For Blue
        this.headMaterial = new CGFappearance(this.scene);
        this.headMaterial.setAmbient(0.0, 0.0, 1.0, 1.0); // Blue ambient color
        this.headMaterial.setDiffuse(0.0, 0.0, 1.0, 1.0); // Blue diffuse color
        this.headMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.headMaterial.setShininess(10.0); // Shininess level
        */

        this.headPosition = [0, 0, 0];

    }

    initEyes() {
        // Create two smaller spheres for the bee's eyes
        this.leftEye = new MySphere(this.scene, this.eyeRadius, 20, 20);
        this.rightEye = new MySphere(this.scene, this.eyeRadius, 20, 20);

        // Define the material for the eyes (black color)
        this.eyeMaterial = new CGFappearance(this.scene);
        this.eyeMaterial.setAmbient(0.0, 0.0, 0.0, 1.0); // Black ambient color
        this.eyeMaterial.setDiffuse(0.0, 0.0, 0.0, 1.0); // Black diffuse color
        this.eyeMaterial.setSpecular(0.0, 0.0, 0.0, 1.0); // Black specular color (no shininess)

        // Calculate positions for the eyes relative to the head
        const eyeY = this.headRadius - 0.4;
        const eyeXOffset = 0.2; // Horizontal offset between the eyes
        const eyeZOffset = 0.3; // Depth offset of the eyes

        this.leftEyePosition = [this.headPosition[0] - eyeXOffset, this.headPosition[1] + eyeY, this.headPosition[2] + eyeZOffset];
        this.rightEyePosition = [this.headPosition[0] + eyeXOffset, this.headPosition[1] + eyeY, this.headPosition[2] + eyeZOffset];
    }

    initThorax() {
        // Create an ellipsoid for the thorax
        this.thorax = new MyEllipsoid(this.scene, this.thoraxRadiusX, this.thoraxRadiusY, this.thoraxRadiusZ, 20, 20);

        // Define the material for the thorax (yellow color)
        this.thoraxMaterial = new CGFappearance(this.scene);
        this.thoraxMaterial.setAmbient(1.0, 0.8, 0.0, 1.0); // Orange-yellow ambient color
        this.thoraxMaterial.setDiffuse(1.0, 0.8, 0.0, 1.0); // Orange-yellow diffuse color
        this.thoraxMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.thoraxMaterial.setShininess(10.0); // Shininess level

        // Calculate position for the thorax relative to the head
        const thoraxOffset = 0.3; // Vertical offset of the thorax from the head's center
        const thoraxOffsetz = 0; // Depth offset of the thorax from the head's center
        const thoraxY = this.headRadius - thoraxOffset; // Position the thorax below the head
        const thoraxZ = -this.headRadius - thoraxOffsetz;

        this.thoraxPosition = [this.headPosition[0], this.headPosition[1] + thoraxY, this.headPosition[2] + thoraxZ];
    }

    initAbdomen() {
        // Create an ellipsoid for the abdomen
        this.abdomen = new MyEllipsoid(this.scene, this.abdomenRadiusX, this.abdomenRadiusY, this.abdomenRadiusZ, 20, 20);

        // Define the material for the abdomen (blue color)
        this.abdomenMaterial = new CGFappearance(this.scene);
        this.abdomenMaterial.setAmbient(1.0, 0.8, 0.0, 1.0); // Orange-yellow ambient color
        this.abdomenMaterial.setDiffuse(1.0, 0.8, 0.0, 1.0); // Orange-yellow diffuse color
        this.abdomenMaterial.setSpecular(0.2, 0.2, 0.2, 1.0); // Dark gray specular color
        this.abdomenMaterial.setShininess(10.0); // Shininess level

        const abdomenOffset = 0.2;

        // Position the abdomen relative to the thorax
        const abdomenY = this.thoraxPosition[1]  // Position the abdomen below the thorax
        const abdomenZ = this.thoraxPosition[2] - this.thoraxRadiusZ - abdomenOffset // Position the abdomen below the thorax
        const abdomenX = this.thoraxPosition[0]; // Center position of the thorax
        this.abdomenPosition = [abdomenX, abdomenY, abdomenZ]; // Center position of the abdomen
    }

    initWings() {
        // Create wings
        this.leftWing = new MyEllipsoid(this.scene, 0.4, 0.2, 0, 4, 20, 20);
        this.rightWing = new MyEllipsoid(this.scene, 0.4, 0.2, 0, 4, 20, 20);

        this.wingMaterial = new CGFappearance(this.scene);
        this.wingMaterial.setAmbient(0.2, 0.2, 0.2, 0.2); // Light blue ambient color with alpha (semi-transparent)
        this.wingMaterial.setDiffuse(0.4, 0.4, 0.4, 0.4); // Light blue diffuse color with alpha (semi-transparent)
        this.wingMaterial.setSpecular(0.6, 0.6, 0.6, 0.6); // Dark gray specular color
        this.wingMaterial.setShininess(40.0); // Shininess level
        this.wingMaterial.setEmission(0, 0, 0, 0);



        // Position wings relative to the bee's body
        this.leftWingPosition = [this.thoraxPosition[0] - 0.7, this.thoraxPosition[1], this.thoraxPosition[2]]; // Left wing position
        this.rightWingPosition = [this.thoraxPosition[0] + 0.7, this.thoraxPosition[1], this.thoraxPosition[2]];
    }

    initAntennae() {
        this.antennae = new MyEllipsoid(this.scene, 0.05, 0.05, 0.2, 20, 20);


        const antennaeY = this.headRadius - 0.1; // Adjust vertical position
        const antennaeX = this.headRadius * 0.5; // Adjust depth position

        this.antennaePositionLeft = [this.headPosition[0] + antennaeX, this.headPosition[1] + antennaeY, this.headPosition[2] + this.headRadius];
        this.antennaePositionRight = [this.headPosition[0] - antennaeX, this.headPosition[1] + antennaeY, this.headPosition[2] + this.headRadius];

    }

    initLegs() {
        // Initialize two pairs of legs for the bee
        this.frontLegs = new MyLeg(this.scene, 3);
        this.rearLegs = new MyLeg(this.scene, 3);

        this.legMaterial = new CGFappearance(this.scene);
        this.legMaterial.setAmbient(0.0, 0.0, 0.0, 1.0); // Black ambient color
        this.legMaterial.setDiffuse(0.0, 0.0, 0.0, 1.0); // Black diffuse color
        this.legMaterial.setSpecular(0.0, 0.0, 0.0, 1.0); // Black specular color (no shininess)


        // Set positions for the legs relative to the body
        this.frontLegPosition = [this.thoraxPosition[0] - 0.2, this.thoraxPosition[1] - 0.2, this.thoraxPosition[2] + 0.05]; // Front legs position
        this.frontLegPositionLeft = [this.thoraxPosition[0] + 0.2, this.thoraxPosition[1] - 0.2, this.thoraxPosition[2] + 0.05]; // Front legs position
        this.rearLegPosition = [this.thoraxPosition[0] - 0.2, this.thoraxPosition[1] - 0.2, this.thoraxPosition[2] - 0.1]; // Rear legs position
        this.rearLegPositionLeft = [this.thoraxPosition[0] + 0.2, this.thoraxPosition[1] - 0.2, this.thoraxPosition[2] - 0.1]; // Rear legs position

    }

    initBeePollen() {
        const polenx = this.thoraxPosition[0];
        const poleny = this.thoraxPosition[1] - 0.5;
        const polenz = this.thoraxPosition[2];

        this.beePollenPosition = [polenx, poleny, polenz];
        this.beepollen = new MyPollen(this.scene, this.PollenMaterial, polenx, poleny, polenz);
    }

    initHivePollen() {
        this.hivePollenPosition = [-64.5, 40, -59];
        this.hivePollen = new MyPollen(this.scene, this.PollenMaterial, 0, 0, 0);
    }






    display() {


        for (var i = 0; i < this.pollens.length; i++) {
            for (var j = 0; j < this.pollens[i].length; j++) {
                this.scene.pushMatrix();
                this.scene.translate(j * 20, this.garden.flowers[i][j].stem_total, i * 20 + 2);
                this.pollens[i][j].display();
                this.scene.popMatrix();
            }
        }

        this.scene.pushMatrix();
        this.scene.translate(this.x, this.y, this.z);

        this.scene.rotate(this.orientation, 0, 1, 0);
        this.scene.scale(this.scaleFactor, this.scaleFactor, this.scaleFactor);



        const oscillationAmplitude = 0.2;
        const flightOffsetY = Math.sin(this.flightTime * 2 * Math.PI) * oscillationAmplitude;

        const wingFlapAmplitude = Math.PI / 9;
        const wingFlapFrequency = 15;
        const wingFlapOffset = Math.sin(this.wingFlapTime * 2 * Math.PI * wingFlapFrequency) * wingFlapAmplitude;

        // Apply the flight offset to the position of each part of the bee
        const currentHeadPosition = [this.headPosition[0], this.headPosition[1] + flightOffsetY, this.headPosition[2]];
        const currentLeftEyePosition = [this.leftEyePosition[0], this.leftEyePosition[1] + flightOffsetY, this.leftEyePosition[2]];
        const currentRightEyePosition = [this.rightEyePosition[0], this.rightEyePosition[1] + flightOffsetY, this.rightEyePosition[2]];
        const currentAntennaePositionLeft = [this.antennaePositionLeft[0], this.antennaePositionLeft[1] + flightOffsetY, this.antennaePositionLeft[2]];
        const currentAntennaePositionRight = [this.antennaePositionRight[0], this.antennaePositionRight[1] + flightOffsetY, this.antennaePositionRight[2]];
        const currentThoraxPosition = [this.thoraxPosition[0], this.thoraxPosition[1] + flightOffsetY, this.thoraxPosition[2]];
        const currentAbdomenPosition = [this.abdomenPosition[0], this.abdomenPosition[1] + flightOffsetY, this.abdomenPosition[2]];
        const currentFrontLegPosition = [this.frontLegPosition[0], this.frontLegPosition[1] + flightOffsetY, this.frontLegPosition[2]];
        const currentFrontLegPositionLeft = [this.frontLegPositionLeft[0], this.frontLegPositionLeft[1] + flightOffsetY, this.frontLegPositionLeft[2]];
        const currentRearLegPosition = [this.rearLegPosition[0], this.rearLegPosition[1] + flightOffsetY, this.rearLegPosition[2]];
        const currentRearLegPositionLeft = [this.rearLegPositionLeft[0], this.rearLegPositionLeft[1] + flightOffsetY, this.rearLegPositionLeft[2]];
        const currentLeftWingPosition = [this.leftWingPosition[0], this.leftWingPosition[1] + flightOffsetY, this.leftWingPosition[2]];
        const currentRightWingPosition = [this.rightWingPosition[0], this.rightWingPosition[1] + flightOffsetY, this.rightWingPosition[2]];
        const currentBeePollenPosition = [this.beePollenPosition[0], this.beePollenPosition[1] + flightOffsetY, this.beePollenPosition[2]];
        //const currentHivePollenPosition = [this.hivePollenPosition[0], this.hivePollenPosition[1], this.hivePollenPosition[2]];


        if (this.beePolen == true) {
            this.scene.pushMatrix();
            this.scene.translate(...currentBeePollenPosition);
            this.beepollen.display();
            this.scene.popMatrix();
        }

        let epsilon = 0.2; // Define a tolerance for the check

        if (this.beePolen == true &&
            Math.abs(this.x - (-64.5)) < epsilon &&
            Math.abs(this.y - 40) < epsilon &&
            Math.abs(this.z - (-59)) < epsilon) {
            this.beePolen = false;
            this.scene.pushMatrix();
            this.scene.translate(-64.5, 40, -59);
            this.hivePollen.display();
            this.scene.popMatrix();
        }


        // Display the head
        this.scene.pushMatrix();
        this.headMaterial.apply();
        this.scene.translate(...currentHeadPosition);
        this.head.display();
        this.scene.popMatrix();

        // Display the left eye
        this.scene.pushMatrix();
        this.scene.translate(...currentLeftEyePosition);
        this.eyeMaterial.apply();
        this.leftEye.display();
        this.scene.popMatrix();

        // Display the right eye
        this.scene.pushMatrix();
        this.scene.translate(...currentRightEyePosition);
        this.eyeMaterial.apply();
        this.rightEye.display();
        this.scene.popMatrix();

        // Display the antennae
        this.scene.pushMatrix();
        this.scene.translate(...currentAntennaePositionLeft);
        this.scene.rotate(-Math.PI * 0.25, 1, 0, 0);
        this.antennae.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(...currentAntennaePositionRight);
        this.scene.rotate(-Math.PI * 0.25, 1, 0, 0);
        this.antennae.display();
        this.scene.popMatrix();

        // Display the thorax
        this.scene.pushMatrix();
        this.scene.translate(...currentThoraxPosition);
        this.thoraxMaterial.apply();
        this.thorax.display();
        this.scene.popMatrix();

        // Display the abdomen
        this.scene.pushMatrix();
        this.scene.translate(...currentAbdomenPosition);
        this.abdomenMaterial.apply();
        this.abdomen.display();
        this.scene.popMatrix();

        // Display the legs
        // Front Right
        this.scene.pushMatrix();
        this.legMaterial.apply();
        this.scene.translate(...currentFrontLegPosition);
        this.scene.rotate(-Math.PI / 4, 0, 1, 0);
        this.scene.rotate(Math.PI * 0.25, 1, 0, 0);
        this.frontLegs.display();
        this.scene.popMatrix();

        // Front Left
        this.scene.pushMatrix();
        this.legMaterial.apply();
        this.scene.translate(...currentFrontLegPositionLeft);
        this.scene.rotate(Math.PI / 4, 0, 1, 0);
        this.scene.rotate(Math.PI * 0.25, 1, 0, 0);
        this.frontLegs.display();
        this.scene.popMatrix();

        // Back Right
        this.scene.pushMatrix();
        this.legMaterial.apply();
        this.scene.translate(...currentRearLegPosition);
        this.scene.rotate(-Math.PI, 0, 1, 0);
        this.scene.rotate(Math.PI * 0.25, 1, 0, 0);
        this.rearLegs.display();
        this.scene.popMatrix();

        // Back Left
        this.scene.pushMatrix();
        this.legMaterial.apply();
        this.scene.translate(...currentRearLegPositionLeft);
        this.scene.rotate(-Math.PI, 0, 1, 0);
        this.scene.rotate(Math.PI * 0.25, 1, 0, 0);
        this.rearLegs.display();
        this.scene.popMatrix();

        // Display the wings
        this.scene.pushMatrix();
        this.scene.translate(...currentLeftWingPosition);
        this.scene.translate(0, 0, 0.2);
        this.scene.rotate(wingFlapOffset, 1, 0, 0);
        this.scene.translate(0, 0, -0.2);
        this.scene.rotate(Math.PI / 3, 1, 0, 0);
        this.wingMaterial.apply();
        this.leftWing.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(...currentRightWingPosition);
        this.scene.translate(0, 0, 0.2);
        this.scene.rotate(wingFlapOffset, 1, 0, 0);
        this.scene.translate(0, 0, -0.2);
        this.scene.rotate(Math.PI / 3, 1, 0, 0);
        this.wingMaterial.apply();
        this.scene.gl.enable(this.scene.gl.BLEND);
        this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);
        this.rightWing.display();
        this.scene.popMatrix();

        this.scene.popMatrix();

    }

    reachedPollen(pollen) {
        if (this.x < pollen.x + 1 && this.x > pollen.x - 1 && this.y < pollen.y + 1 && this.y > pollen.y - 1 && this.z < pollen.z + 1 && this.z > pollen.z - 1) {
            return true;
        }


        return false;
    }

    takePollen() {
        let minDist = Infinity;
        let closestPollen = null;
        let closestI = null;
        let closestJ = null;

        if (this.y < 35 && this.y > 2 && this.velocityVert == 0) {
            for (let i = 0; i < this.pollens.length; i++) {
                for (let j = 0; j < this.pollens[i].length; j++) {
                    let dx = this.x - this.pollens[i][j].x;
                    let dy = this.y - this.pollens[i][j].y;
                    let dz = this.z - this.pollens[i][j].z;
                    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                    if (dist < minDist) {
                        minDist = dist;
                        closestPollen = this.pollens[i][j]; // Store the closest pollen object
                        closestI = i;
                        closestJ = j;
                    }
                }
            }
            let newPollen = new MyPollen(this.scene, this.PollenMaterial, 0, 0, 0, true);
            this.pollens[closestI][closestJ] = new MyPollen(this.scene, this.PollenMaterial, 0, 0, 0, true);
            this.beePolen = true;
            this.velocityVert = -3;
        }
    }


    turn(v) {
        this.orientation += v * this.speedFactor;
    }

    accelerate(v) {
        this.velocity = Math.max(0, this.velocity + v * this.speedFactor);
    }

    descend(v) {

        this.velocityVert = this.velocityVert + v * this.speedFactor;
    }

    reset() {
        this.x = 0;
        this.y = 35;
        this.z = 0;
        this.orientation = 0;
        this.velocity = 0;
        this.velocityVert = 0;
        this.moveToHive = false;
    }

    goToHive() {
        this.moveToHive = true;
    }

    update(t) {

        this.flightTime += t;
        this.wingFlapTime += t;

        this.x += this.velocity * t * -Math.sin(-this.orientation);
        this.z += this.velocity * t * Math.cos(this.orientation);

        let reachedAnyPollen = false;
        for (let i = 0; i < 5; i++) {
            for (let j = 0; j < 5; j++) {
                if (this.reachedPollen(this.pollens[i][j])) {
                    reachedAnyPollen = true;
                    break;
                }
            }
            if (reachedAnyPollen) {
                break;
            }
        }

        if (this.moveToHive == true) {

            const hive = {
                x: -64.5,
                y: 40,
                z: -59
            };

            const dx = hive.x - this.x;
            const dy = hive.y - this.y;
            const dz = hive.z - this.z;

            // Calculate the distance to the hive
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            // If the bee is close enough to the hive, stop moving
            if (dist < this.velocityToHive * t) {
                this.velocityToHive = 0;
            } else {
                this.orientation = -Math.atan2(dx, dz) + Math.PI / 2;
                // Normalize the direction vector
                const dirX = dx / dist;
                const dirY = dy / dist;
                const dirZ = dz / dist;

                // Update the bee's position
                this.x += dirX * this.velocityToHive * t;
                this.y += dirY * this.velocityToHive * t;
                this.z += dirZ * this.velocityToHive * t;
            }

            // Update the bee's orientation
        }



        if (reachedAnyPollen) {
            this.velocityVert = 0;
        }
        else {
            if (this.y > 2 && this.y < 36) {
                this.y -= this.velocityVert * t;

            } else {
                this.velocityVert = 0;
            }
        }



    }

}