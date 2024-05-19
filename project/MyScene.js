import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFshader, CGFtexture } from "../lib/CGF.js";
import { MyPanorama } from "./MyPanorama.js";
import { MyPlane } from "./MyPlane.js";
import { MySphere } from "./MySphere.js";
import { MyFlower } from "./flower/MyFlower.js";
import { MyRock } from "./rocks/MyRock.js";
import { MyRockSet } from "./rocks/MyRockSet.js";
import { MyBee } from "./bee/MyBee.js";


/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
  }
  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    //Background color
    this.gl.clearColor(0.0, 0.0, 0.0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);


    this.texture = new CGFtexture(this, 'images/pan2.jpg');
    this.planeTexture = new CGFtexture(this, 'images/grass.jpg');
    this.rocksTexture = new CGFtexture(this, 'images/rock.jpg');

    //Initialize scene objects
    this.axis = new CGFaxis(this);
    this.plane = new MyPlane(this, 30);
    this.sphere = new MySphere(this, 20, 20, 20, false);
    this.flower = new MyFlower(this);
    this.panorama = new MyPanorama(this, this.texture);
    this.rock = new MyRock(this, 1, 20, 20, 0.2, 2.0);
    this.rockset = new MyRockSet(this, 5, 1, 3, 0.1, 0.5, 0.7, 2.0, 5.0, 10.0);
    this.bee = new MyBee(this);

    //Objects connected to MyInterface
    this.displayAxis = true;
    this.scaleFactor = 1;

    this.enableTextures(true);

  }
  initLights() {
    this.lights[0].setPosition(15, 0, 5, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }
  initCameras() {
    this.camera = new CGFcamera(
      1.0,
      0.1,
      1000,
      vec3.fromValues(50, 10, 15),
      vec3.fromValues(0, 0, 0)
    );
  }
  setDefaultAppearance() {
    this.setAmbient(0.2, 0.4, 0.8, 1.0);
    this.setDiffuse(0.2, 0.4, 0.8, 1.0);
    this.setSpecular(0.2, 0.4, 0.8, 1.0);
    this.setShininess(10.0);
  }

  initMaterials() {
    this.planeMaterial = new CGFappearance(this.scene);
    this.planeMaterial.setAmbient(0, 0, 0, 1.0);
    this.planeMaterial.setSpecular(1, 0, 0, 1.0);
    this.planeMaterial.setShininess(10.0);
    this.planeMaterial.loadTexture('images/grass.jpg');
  }

  animate() {
    let currentTime = Date.now();
    if (this.previousTime) {
        let deltaTime = (currentTime - this.previousTime) / 1000; 
        this.bee.update(deltaTime);
    }
    this.previousTime = currentTime;

    // Request the next frame
    requestAnimationFrame(this.animate.bind(this));
}

  display() {
    // ---- BEGIN Background, camera and axis setup
    // Clear image and depth buffer everytime we update the scene
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    // Initialize Model-View matrix as identity (no transformation
    this.updateProjectionMatrix();
    this.loadIdentity();
    // Apply transformations corresponding to the camera position relative to the origin
    this.applyViewMatrix();

    // Draw axis
    if (this.displayAxis) this.axis.display();

    // ---- BEGIN Primitive drawing section
    
    //this.material.apply();
    //this.sphere.display();
    this.panorama.display();
    //this.flower.display();

    this.pushMatrix();
    //this.planeMaterial.apply();
    this.planeTexture.bind();
    this.translate(0, -100, 0);
    this.scale(400, 400, 400);
    this.rotate(-Math.PI / 2.0, 1, 0, 0);
    this.plane.display();
    this.popMatrix();

    //this.pushMatrix();
    //this.translate(0, -100, 0);
    //this.rockset.display();
    //this.popMatrix();
    
    this.pushMatrix();
    this.bee.display();
    this.popMatrix();

    this.animate()

    // ---- END Primitive drawing section
  }
}
