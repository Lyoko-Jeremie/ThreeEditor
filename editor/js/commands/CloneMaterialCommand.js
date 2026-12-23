import { Command } from '../Command.js';
import { ObjectLoader } from 'three';

/**
 * 复制当前物体所选材质槽的材质，并把该槽的引用替换为复制出来的新材质实例。
 *
 * 与上游 SetMaterialCommand 的区别：SetMaterialCommand 只把某个已存在的材质实例换到对象上，不复制材质；
 * 本命令在构造时调用 Material.clone()——保留材质类型、名称与全部材质属性设置，新实例自带新的 uuid，
 * 因此之后修改新材质不会影响仍共享旧材质的其他物体（例如一起克隆出来的物体）。
 *
 * 维护注意：
 * - Material.clone() 只复制材质本身；map 等贴图引用仍与旧材质共享（three.js 的既有语义），不在此复制纹理。
 * - 会同时维护 editor.materials 与 materialsRefCounter：先 addMaterial(newMaterial)，再 setObjectMaterial，
 *   最后 removeMaterial(oldMaterial)；撤销走相反的同一流程。旧材质仍被其他物体或其他材质槽引用时，
 *   引用计数不会归零，因此会继续留在 editor.materials 中。
 * - toJSON/fromJSON 保存两侧材质的完整 JSON（与 SetMaterialCommand 一致），保证保存→重新加载后历史可撤销。
 *   fromJSON 优先复用 editor.materials 中已登记的实例，避免反序列化出与场景对象脱节的副本；
 *   只有当前场景已不再引用的那一侧才重建实例。
 * - 已知上游遗留问题不在本命令处理：Sidebar.Material.js 的「更新」按钮只改当前材质实例的 uuid，
 *   不同步 editor.materials 的字典键。本命令只按材质实例本身维护字典，不尝试修复该错位
 *   （原因与说明见 Sidebar.Material.js 中「更新」按钮处的注释）。
 */
class CloneMaterialCommand extends Command {

	/**
	 * @param {Editor} editor
	 * @param {THREE.Object3D|null} [object=null]
	 * @param {number} [materialSlot=0]
	 * @constructor
	 */
	constructor( editor, object = null, materialSlot = 0 ) {

		super( editor );

		this.type = 'CloneMaterialCommand';
		this.name = editor.strings.getKey( 'command/SetMaterial' ) + ': ' + editor.strings.getKey( 'sidebar/material/copy' );

		this.object = object;
		this.materialSlot = materialSlot;

		const material = ( object !== null ) ? editor.getObjectMaterial( object, materialSlot ) : null;

		this.oldMaterial = material || null;
		this.newMaterial = material ? material.clone() : null;

	}

	execute() {

		if ( this.object === null || this.oldMaterial === null || this.newMaterial === null ) return;

		const editor = this.editor;

		editor.addMaterial( this.newMaterial );
		editor.setObjectMaterial( this.object, this.materialSlot, this.newMaterial );
		editor.removeMaterial( this.oldMaterial );

		editor.signals.materialChanged.dispatch( this.object, this.materialSlot );

	}

	undo() {

		if ( this.object === null || this.oldMaterial === null || this.newMaterial === null ) return;

		const editor = this.editor;

		editor.addMaterial( this.oldMaterial );
		editor.setObjectMaterial( this.object, this.materialSlot, this.oldMaterial );
		editor.removeMaterial( this.newMaterial );

		editor.signals.materialChanged.dispatch( this.object, this.materialSlot );

	}

	toJSON() {

		const output = super.toJSON( this );

		output.objectUuid = this.object.uuid;
		output.materialSlot = this.materialSlot;
		output.oldMaterial = this.oldMaterial.toJSON();
		output.newMaterial = this.newMaterial.toJSON();

		return output;

	}

	fromJSON( json ) {

		super.fromJSON( json );

		const editor = this.editor;

		this.object = editor.objectByUuid( json.objectUuid ) || null;
		this.materialSlot = json.materialSlot;

		// 优先复用已登记的实例；只有当前场景不再引用的那一侧才解析重建。
		this.oldMaterial = findMaterialByUuid( editor, json.oldMaterial.uuid ) || parseMaterial( json.oldMaterial );
		this.newMaterial = findMaterialByUuid( editor, json.newMaterial.uuid ) || parseMaterial( json.newMaterial );

	}

}

function findMaterialByUuid( editor, uuid ) {

	// 按值遍历而不是直接读 editor.materials[ uuid ]：不依赖字典键与 material.uuid 一致
	// （上游「更新」按钮会破坏这种一致性，本项目决定不修复，见 Sidebar.Material.js）。
	for ( const material of Object.values( editor.materials ) ) {

		if ( material.uuid === uuid ) return material;

	}

	return null;

}

function parseMaterial( json ) {

	// 与 SetMaterialCommand.fromJSON 保持一致：从材质 JSON 重建实例（含其贴图引用）。
	const loader = new ObjectLoader();
	const images = loader.parseImages( json.images );
	const textures = loader.parseTextures( json.textures, images );
	const materials = loader.parseMaterials( [ json ], textures );

	return materials[ json.uuid ];

}

export { CloneMaterialCommand };
