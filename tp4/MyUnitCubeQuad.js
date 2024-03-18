import { CGFobject } from '../lib/CGF.js';
import { MyQuad } from './MyQuad.js';

/**
 * MyTriangle
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCubeQuad extends CGFobject {
    constructor(scene, texTopo, texFrente, texDireita, texTras, texEsquerda, texFundo) {
        super(scene);
        this.unitCubeQuad = new MyQuad(this.scene);
        this.texTopo = texTopo;
        this.texFrente = texFrente;
        this.texDireita = texDireita;
        this.texTras = texTras;
        this.texEsquerda = texEsquerda;
        this.texFundo = texFundo;
    }
    display() {
        //Top
        this.scene.pushMatrix()
        this.scene.translate(0,0.5,0)
        this.scene.rotate(3*Math.PI/2 ,1, 0, 0)
        this.texTopo.bind()
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.unitCubeQuad.display()
        this.scene.popMatrix()
        //Bottom
        this.scene.pushMatrix()
        this.scene.translate(0,-0.5,0)
        this.scene.rotate(Math.PI/2 ,1, 0, 0)
        this.texFundo.bind()
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.unitCubeQuad.display()
        this.scene.popMatrix()
        //Front
        this.scene.pushMatrix()
        this.scene.translate(0.5, 0, 0)
        this.scene.rotate(Math.PI/2, 0, 1, 0)
        this.texFrente.bind()
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.unitCubeQuad.display()
        this.scene.popMatrix()
        //Back
        this.scene.pushMatrix()
        this.scene.translate(-0.5, 0, 0)
        this.scene.rotate(3*Math.PI/2, 0, 1, 0)
        this.texTras.bind()
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.unitCubeQuad.display()
        this.scene.popMatrix()
        //Left
        this.scene.pushMatrix()
        this.scene.translate(0,0,0.5)
        this.texEsquerda.bind()
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.unitCubeQuad.display()
        this.scene.popMatrix()
        //Right
        this.scene.pushMatrix()
        this.scene.translate(0,0,-0.5)
        this.scene.rotate(Math.PI,1, 0, 0)
        this.scene.rotate(Math.PI,0, 0, 1)
        this.texDireita.bind()
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.unitCubeQuad.display()
        this.scene.popMatrix()   
    }
}