import { Command } from '../Command.js';
import { ObjectLoader } from 'three';

class AddObjectCommand extends Command {

	/**
	 * @param {Editor} editor
	 * @param {THREE.Object3D|null} [object=null]
	 * @param {THREE.Object3D|null} [parent=null] 可选父对象；不传时保持现有行为，作为 scene 根对象加入
	 * @constructor
	 */
	constructor( editor, object = null, parent = null ) {

		super( editor );

		this.type = 'AddObjectCommand';

		this.object = object;
		// 可选父对象：例如吊装挂点球必须挂在无人机/可吊装物体根下，而不是 scene 根。
		// 只保存在命令实例上（撤销/重做复用同一实例），不参与 JSON 序列化。
		this.parent = parent;

		if ( object !== null ) {

			this.name = editor.strings.getKey( 'command/AddObject' ) + ': ' + object.name;

		}

	}

	execute() {

		if ( this.parent ) {

			this.editor.addObject( this.object, this.parent, this.parent.children.length );

		} else {

			this.editor.addObject( this.object );

		}
		this.editor.select( this.object );

	}

	undo() {

		this.editor.removeObject( this.object );
		this.editor.deselect();

	}

	toJSON() {

		const output = super.toJSON( this );

		output.object = this.object.toJSON();

		return output;

	}

	fromJSON( json ) {

		super.fromJSON( json );

		this.object = this.editor.objectByUuid( json.object.object.uuid );

		if ( this.object === undefined ) {

			const loader = new ObjectLoader();
			this.object = loader.parse( json.object );

		}

	}

}

export { AddObjectCommand };
