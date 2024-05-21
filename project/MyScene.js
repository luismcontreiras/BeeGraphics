import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFshader, CGFtexture } from "../lib/CGF.js";
import { MyPanorama } from "./MyPanorama.js";
import { MyPlane } from "./MyPlane.js";
import { MySphere } from "./MySphere.js";
import { MyRockSet } from "./rocks/MyRockSet.js";
import { MyRock } from "./rocks/MyRock.js"
import { MyBee } from "./bee/MyBee.js";
import { MyGarden } from "./MyGarden.js"
import { MyHive } from "./hive/MyHive.js"
import { MyPollen } from "./bee/MyPollen.js"
import { grass } from "./grass.js"

/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
    this.currentTime = 0;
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

    this.planeMaterial = new CGFappearance(this);
    this.planeMaterial.setAmbient(0.3, 0.3, 0.3, 1);
    this.planeMaterial.setDiffuse(1, 1, 1, 1);
    this.planeMaterial.setSpecular(0.0, 0.0, 0.0, 1);
    this.planeMaterial.setShininess(10.0);
    this.planeMaterial.loadTexture('images/grass.jpg');

    //Initialize scene objects
    this.axis = new CGFaxis(this);
    this.plane = new MyPlane(this, 30);
    this.sphere = new MySphere(this, 20, 20, 20, false);
    this.panorama = new MyPanorama(this, this.texture);
    this.garden = new MyGarden(this);
    this.bee = new MyBee(this, 0, 35, 0, 0, 0, 0, this.garden);
    this.rock = new MyRock(this, 1, 20, 20, 0.2, 2.0);
    this.rockset = new MyRockSet(this, 13, 1, 2, 0.2, 0.7, 1.7, 1.8, 5.0, 10.0); // Example parameters
    this.hive = new MyHive(this);
    this.hivePollen = new MyPollen(this, this.bee.PollenMaterial, -64.5, 40, -59);
    this.grass = new grass(this, 1000);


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


  animate() {
    let currentTime = Date.now();
    if (this.previousTime) {
      let deltaTime = (currentTime - this.previousTime) / 1000;
      this.bee.update(deltaTime);
      //this.bee.update(deltaTime);
    }
    this.previousTime = currentTime;

    // Request the next frame
    requestAnimationFrame(this.animate.bind(this));
  }



  checkKeys() {
    var text = "Keys pressed: ";
    var keysPressed = false;

    // Check for key codes e.g. in https://keycode.info/
    if (this.gui.isKeyPressed("KeyW")) {
      text += " W ";
      keysPressed = true;
      this.bee.accelerate(0.1);
    }


    if (this.gui.isKeyPressed("KeyS")) {
      text += " S ";
      keysPressed = true;
      this.bee.accelerate(-0.1);
    }

    if (this.gui.isKeyPressed("KeyA")) {
      text += " A ";
      keysPressed = true;
      this.bee.turn(Math.PI / 60);
    }

    if (this.gui.isKeyPressed("KeyD")) {
      text += " D ";
      keysPressed = true;
      this.bee.turn(-Math.PI / 60);
    }

    if (this.gui.isKeyPressed("KeyR")) {
      text += " R ";
      keysPressed = true;
      this.bee.reset();
    }

    if (this.gui.isKeyPressed("KeyF")) {
      text += " F ";
      keysPressed = true;
      this.bee.descend(1);
    }

    if (this.gui.isKeyPressed("KeyP")) {
      text += " P ";
      keysPressed = true;
      this.bee.takePollen();
    }

    if (this.gui.isKeyPressed("KeyO")) {
      text += " O ";
      keysPressed = true;
      this.bee.goToHive();
    }


    if (keysPressed) console.log(text);
  }

  update() {
    this.checkKeys();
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

    this.update();

    // Draw axis
    if (this.displayAxis) this.axis.display();

    // ---- BEGIN Primitive drawing section


    this.panorama.display();
    this.pushMatrix();
    this.garden.display();
    this.popMatrix();

    this.pushMatrix();
    this.planeMaterial.apply();
    this.scale(400, 400, 400);
    this.rotate(-Math.PI / 2.0, 1, 0, 0);
    this.plane.display();
    this.popMatrix();


    this.pushMatrix();
    this.translate(-75, -5, -75);
    this.scale(2, 2, 2);
    this.rockset.display();
    this.popMatrix();

    this.pushMatrix();
    this.scale(30, 30, 30);
    this.translate(-2.5, 1.8, -2.5);
    this.hive.display();
    this.popMatrix();

    this.pushMatrix();
    this.bee.display();
    this.popMatrix();

    this.pushMatrix();
    this.scale(3, 3, 3);
    this.grass.display();
    this.popMatrix();


    this.animate();


  }
}
