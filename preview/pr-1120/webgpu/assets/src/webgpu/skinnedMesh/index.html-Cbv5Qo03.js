import"../../../modulepreload-polyfill-B5Qt9EMX.js";import{a3 as H,h as S,F as U,W as oe}from"../../../WebGPU-BIasr-UE.js";import{G as ae}from"../../../lil-gui.esm-ItvJbUpV.js";import{m as a,v as L,q as ce}from"../../../wgpu-matrix.module-By3F0x4_.js";const fe=(s,e)=>Math.floor((s+e-1)/e)*e,ue=s=>{switch(s){case"SCALAR":return 0;case"VEC2":return 1;case"VEC3":return 2;case"VEC4":return 3;case"MAT2":return 4;case"MAT3":return 5;case"MAT4":return 6;default:throw Error(`Unhandled glTF Type ${s}`)}},Q=s=>{switch(s){case 0:return 1;case 1:return 2;case 2:return 3;case 3:case 4:return 4;case 5:return 9;case 6:return 16;default:throw Error(`Invalid glTF Type ${s}`)}},de=(s,e)=>{let t;switch(s){case 5120:t="sint8";break;case 5121:t="uint8";break;case 5122:t="sint16";break;case 5123:t="uint16";break;case 5124:t="int32";break;case 5125:t="uint32";break;case 5126:t="float32";break;default:throw Error(`Unrecognized or unsupported glTF type ${s}`)}switch(Q(e)){case 1:return t;case 2:return`${t}x2`;case 3:return`${t}x3`;case 4:return`${t}x4`;default:throw Error(`Invalid number of components for gltfType: ${e}`)}},le=(s,e)=>{let t;switch(s){case 5120:t=1;break;case 5121:t=1;break;case 5122:t=2;break;case 5123:t=2;break;case 5124:t=4;break;case 5125:t=4;break;case 5126:t=4;break;case 5130:t=8;break;default:throw Error("Unrecognized GLTF Component Type?")}return Q(e)*t},pe=s=>{switch(s){case"float32":return"f32";case"float32x2":return"vec2f";case"float32x3":return"vec3f";case"float32x4":return"vec4f";case"uint32":return"u32";case"uint32x2":return"vec2u";case"uint32x3":return"vec3u";case"uint32x4":return"vec4u";case"uint8x2":return"vec2u";case"uint8x4":return"vec4u";case"uint16x4":return"vec4u";case"uint16x2":return"vec2u";default:return"f32"}};class he{constructor(e,t,o){this.buffer=new Uint8Array(e,t,o)}}class me{constructor(e,t){this.gpuBuffer=null,this.byteLength=t.byteLength,this.byteStride=0,t.byteStride!==void 0&&(this.byteStride=t.byteStride);let o=0;t.byteOffset!==void 0&&(o=t.byteOffset),this.view=e.buffer.subarray(o,o+this.byteLength),this.needsUpload=!1,this.gpuBuffer=null}upload(){const e={size:fe(this.view.byteLength,4),data:this.view.buffer};this.gpuBuffer=e,this.needsUpload=!1}}class we{constructor(e,t){this.count=t.count,this.componentType=t.componentType,this.structureType=ue(t.type),this.view=e,this.byteOffset=0,t.byteOffset!==void 0&&(this.byteOffset=t.byteOffset)}get byteStride(){const e=le(this.componentType,this.structureType);return Math.max(e,this.view.byteStride)}get byteLength(){return this.count*this.byteStride}get vertexType(){return de(this.componentType,this.structureType)}}class ve{constructor(e,t,o){this.renderPipeline=null,this.attributes=[],this.topology=e,this.renderPipeline=null,this.attributeMap=t,this.attributes=o,this.vertices={},this.attributes.forEach((c,p)=>{const u=this.attributeMap[c].view.view,i=this.attributeMap[c].vertexType,g=c.toLowerCase().replace(/_0$/,""),x=H[i].typedArrayConstructor,B=new x(u.buffer,u.byteOffset,u.byteLength/x.BYTES_PER_ELEMENT);this.vertices[g]={data:B,format:i}});{const c=t.INDICES;if(!c)throw new Error("Missing index accessor.");const p=c.view.view,u=c.vertexType;if(u!=="uint16"&&u!=="uint32")throw new Error(`Unsupported index format ${u}.`);u==="uint16"?this.indices=new Uint16Array(p.buffer,p.byteOffset,p.byteLength/Uint16Array.BYTES_PER_ELEMENT):this.indices=new Uint32Array(p.buffer,p.byteOffset,p.byteLength/Uint32Array.BYTES_PER_ELEMENT)}}buildRenderPipeline(e,t,o){let c=`struct VertexInput {
`;this.attributes.forEach((g,x)=>{const B=this.attributeMap[g].vertexType,T=g.toLowerCase().replace(/_0$/,"");c+=`	@location(${x}) ${T}: ${pe(B)},
`}),c+="}";const p={code:c+e},u={code:c+t},i={label:`${o}.pipeline`,vertex:p,fragment:u,depthStencil:{depthWriteEnabled:!0,depthCompare:"less"}};this.renderPipeline=i}render(e,t){let o;if(this.indices)o={__type__:"DrawIndexed",indexCount:this.indices.length};else{const u=this.vertices[Object.keys(this.vertices)[0]];if(!u)throw new Error("Missing vertex attribute.");o={__type__:"DrawVertex",vertexCount:u.data.byteLength/H[u.format].byteSize}}let c={topology:"triangle-list"};if(this.topology==5&&(c={topology:"triangle-strip"}),!this.renderPipeline)throw new Error("Render pipeline has not been built.");S(this.renderPipeline).primitive=c;const p={pipeline:this.renderPipeline,bindingResources:t,vertices:this.vertices,indices:this.indices,draw:o};e.push(p)}}class be{constructor(e,t){this.name=e,this.primitives=t}buildRenderPipeline(e,t){for(let o=0;o<this.primitives.length;++o)this.primitives[o].buildRenderPipeline(e,t,`PrimitivePipeline${o}`)}render(e,t){for(let o=0;o<this.primitives.length;++o)this.primitives[o].render(e,t)}}const ge=s=>{if(s.getUint32(0,!0)!=1179937895)throw Error("Provided file is not a glB file");if(s.getUint32(4,!0)!=2)throw Error("Provided file is glTF 2.0 file")},xe=s=>{if(s[1]!=5130562)throw Error("Invalid glB: The second chunk of the glB file is not a binary chunk!")};class K{constructor(e=[0,0,0],t=[0,0,0,1],o=[1,1,1]){this.position=e,this.rotation=t,this.scale=o}getMatrix(){const e=a.identity();a.scale(e,this.scale,e);const t=a.fromQuat(this.rotation);return a.multiply(t,e,e),a.translate(e,this.position,e),e}}class ee{constructor(e,t,o){this.test=0,this.nodeTransformBindGroup={node_uniforms:{value:{world_matrix:new Float32Array(16)}}},this.name=t||`node_${e.position} ${e.rotation} ${e.scale}`,this.source=e,this.parent=null,this.children=[],this.localMatrix=a.identity(),this.worldMatrix=a.identity(),this.drawables=[],this.skin=o}setParent(e){this.parent&&(this.parent.removeChild(this),this.parent=null),e.addChild(this),this.parent=e}updateWorldMatrix(e){this.localMatrix=this.source.getMatrix(),e?a.multiply(e,this.localMatrix,this.worldMatrix):a.copy(this.localMatrix,this.worldMatrix);const t=this.worldMatrix;S(this.nodeTransformBindGroup.node_uniforms.value).world_matrix=t;for(const o of this.children)o.updateWorldMatrix(t)}traverse(e){e(this);for(const t of this.children)t.traverse(e)}renderDrawables(e,t){if(this.drawables!==void 0)for(const o of this.drawables)this.skin?o.render(e,{...t,...this.nodeTransformBindGroup,...this.skin.skinBindGroup}):o.render(e,{...t,...this.nodeTransformBindGroup});for(const o of this.children)o.renderDrawables(e,t)}addChild(e){this.children.push(e)}removeChild(e){const t=this.children.indexOf(e);this.children.splice(t,1)}}class _e{constructor(e){this.nodes=e.nodes,this.name=e.name,this.root=new ee(new K,e.name)}}class ye{constructor(e,t){if(e.componentType!==5126||e.byteStride!==64)throw Error("This skin's provided accessor does not access a mat4x4f matrix, or does not access the provided mat4x4f data correctly");this.inverseBindMatrices=new Float32Array(e.view.view.buffer,e.view.view.byteOffset,e.view.view.byteLength/4),this.joints=t,this.jointMatricesUniformBuffer=new Float32Array(16*t.length),this.inverseBindMatricesUniformBuffer=new Float32Array(this.inverseBindMatrices),this.skinBindGroup={joint_matrices:{bufferView:this.jointMatricesUniformBuffer},inverse_bind_matrices:{bufferView:this.inverseBindMatricesUniformBuffer}}}update(e,t){const o=a.inverse(t[e].worldMatrix),c=U.getBuffer(this.jointMatricesUniformBuffer.buffer),p=c.writeBuffers||[];for(let u=0;u<this.joints.length;u++){const i=this.joints[u],g=a.identity();a.multiply(o,t[i].worldMatrix,g);const x=g;p.push({bufferOffset:u*64,data:x})}S(c).writeBuffers=p}}const je=async s=>{const e=new DataView(s,0,20);ge(e);const t=e.getUint32(12,!0),o=JSON.parse(new TextDecoder("utf-8").decode(new Uint8Array(s,20,t))),c=o.accessors,p=o.bufferViews,u=o.meshes;if(!c||!p||!u)throw new Error("GLB JSON is missing accessors, bufferViews, or meshes.");const i=o.samplers??[],g=o.skins??[],x=o.nodes??[],B=o.scenes??[],T=new Uint32Array(s,20+t,2);xe(T);const G=new he(s,28+t,T[0]);for(const n of c)n.byteOffset=n.byteOffset??0,n.normalized=n.normalized??!1;for(const n of p)n.byteOffset=n.byteOffset??0;for(const n of i)n.wrapS=n.wrapS??10497,n.wrapT=n.wrapT??10947;for(const n of u)for(const d of n.primitives){if(d.indices!==void 0){const l=c[d.indices];if(!l||l.bufferView===void 0)throw new Error("Invalid index accessor.");const f=p[l.bufferView];if(!f)throw new Error("Invalid index buffer view.");l.bufferViewUsage=(l.bufferViewUsage??0)|GPUBufferUsage.INDEX,f.usage=(f.usage??0)|GPUBufferUsage.INDEX}for(const l of Object.values(d.attributes)){const f=c[l];if(!f||f.bufferView===void 0)throw new Error("Invalid vertex accessor.");const m=p[f.bufferView];if(!m)throw new Error("Invalid vertex buffer view.");f.bufferViewUsage=(f.bufferViewUsage??0)|GPUBufferUsage.VERTEX,m.usage=(m.usage??0)|GPUBufferUsage.VERTEX}}const M=[];for(let n=0;n<p.length;++n)M.push(new me(G,p[n]));const b=[];for(let n=0;n<c.length;++n){const d=c[n],l=d.bufferView;if(l===void 0)throw new Error("Accessor is missing its buffer view.");const f=M[l];if(!f)throw new Error(`Invalid buffer view ${l}.`);b.push(new we(f,d))}const k=[];for(let n=0;n<u.length;n++){const d=u[n],l=[];for(let f=0;f<d.primitives.length;++f){const m=d.primitives[f],P=m.mode??4;if(P!=4&&P!=5)throw Error(`Unsupported primitive mode ${m.mode}`);const A={},C=[];if(m.indices!==void 0){const y=b[m.indices];if(!y)throw new Error(`Invalid index accessor ${m.indices}.`);A.INDICES=y}for(const y in m.attributes){const I=b[m.attributes[y]];if(!I)throw new Error(`Invalid attribute accessor ${m.attributes[y]}.`);if(A[y]=I,I.structureType>3)throw Error("Vertex attribute accessor accessed an unsupported data type for vertex attribute");C.push(y)}l.push(new ve(P,A,C))}k.push(new be(d.name??"",l))}const O=[];for(const n of g){const d=n.inverseBindMatrices===void 0?void 0:b[n.inverseBindMatrices];if(!d)throw new Error("Skin is missing its inverse bind matrices.");d.view.needsUpload=!0}for(let n=0;n<M.length;++n)M[n].needsUpload&&M[n].upload();for(const n of g){const d=n.inverseBindMatrices===void 0?void 0:b[n.inverseBindMatrices];if(!d)throw new Error("Skin is missing its inverse bind matrices.");const l=n.joints;O.push(new ye(d,l))}const E=[];for(const n of x){const d=new K(n.translation,n.rotation,n.scale),l=new ee(d,n.name,n.skin===void 0?void 0:O[n.skin]),f=n.mesh===void 0?void 0:k[n.mesh];f&&l.drawables.push(f),E.push(l)}E.forEach((n,d)=>{const l=x[d].children;l&&l.forEach(f=>{const m=E[f];if(!m)throw new Error(`Invalid child node ${f}.`);m.setParent(n)})});const N=[];for(const n of B){const d=new _e(n);(d.nodes??[]).forEach(f=>{const m=E[f];if(!m)throw new Error(`Invalid scene child node ${f}.`);m.setParent(d.root)}),N.push(d)}return{meshes:k,nodes:E,scenes:N,skins:O}},J=`// Whale.glb Vertex attributes
// Read in VertexInput from attributes
// f32x3    f32x3   f32x2       u8x4       f32x4
struct VertexOutput {
  @builtin(position) Position: vec4f,
  @location(0) normal: vec3f,
  @location(1) joints: vec4f,
  @location(2) weights: vec4f,
}

struct CameraUniforms {
  proj_matrix: mat4x4f,
  view_matrix: mat4x4f,
  model_matrix: mat4x4f,
}

struct GeneralUniforms {
  render_mode: u32,
  skin_mode: u32,
}

struct NodeUniforms {
  world_matrix: mat4x4f,
}

@group(0) @binding(0) var<uniform> camera_uniforms: CameraUniforms;
@group(1) @binding(0) var<uniform> general_uniforms: GeneralUniforms;
@group(2) @binding(0) var<uniform> node_uniforms: NodeUniforms;
@group(3) @binding(0) var<storage, read> joint_matrices: array<mat4x4f>;
@group(3) @binding(1) var<storage, read> inverse_bind_matrices: array<mat4x4f>;

@vertex
fn vertexMain(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  // Compute joint_matrices * inverse_bind_matrices
  let joint0 = joint_matrices[input.joints[0]] * inverse_bind_matrices[input.joints[0]];
  let joint1 = joint_matrices[input.joints[1]] * inverse_bind_matrices[input.joints[1]];
  let joint2 = joint_matrices[input.joints[2]] * inverse_bind_matrices[input.joints[2]];
  let joint3 = joint_matrices[input.joints[3]] * inverse_bind_matrices[input.joints[3]];
  // Compute influence of joint based on weight
  let skin_matrix = 
    joint0 * input.weights[0] +
    joint1 * input.weights[1] +
    joint2 * input.weights[2] +
    joint3 * input.weights[3];
  // Position of the vertex relative to our world
  let world_position = vec4f(input.position.x, input.position.y, input.position.z, 1.0);
  // Vertex position with model rotation, skinning, and the mesh's node transformation applied.
  let skinned_position = camera_uniforms.model_matrix * skin_matrix * node_uniforms.world_matrix * world_position;
  // Vertex position with only the model rotation applied.
  let rotated_position = camera_uniforms.model_matrix * world_position;
  // Determine which position to used based on whether skinMode is turnd on or off.
  let transformed_position = select(
    rotated_position,
    skinned_position,
    general_uniforms.skin_mode == 0
  );
  // Apply the camera and projection matrix transformations to our transformed position;
  output.Position = camera_uniforms.proj_matrix * camera_uniforms.view_matrix * transformed_position;
  output.normal = input.normal;
  // Convert u32 joint data to f32s to prevent flat interpolation error.
  output.joints = vec4f(f32(input.joints[0]), f32(input.joints[1]), f32(input.joints[2]), f32(input.joints[3]));
  output.weights = input.weights;
  return output;
}

@fragment
fn fragmentMain(input: VertexOutput) -> @location(0) vec4f {
  switch general_uniforms.render_mode {
    case 1: {
      return input.joints;
    } 
    case 2: {
      return input.weights;
    }
    default: {
      return vec4f(input.normal, 1.0);
    }
  }
}`,q=`struct VertexInput {
  @location(0) vert_pos: vec2f,
  @location(1) joints: vec4u,
  @location(2) weights: vec4f
}

struct VertexOutput {
  @builtin(position) Position: vec4f,
  @location(0) world_pos: vec3f,
  @location(1) joints: vec4f,
  @location(2) weights: vec4f,
}

struct CameraUniforms {
  projMatrix: mat4x4f,
  viewMatrix: mat4x4f,
  modelMatrix: mat4x4f,
}

struct GeneralUniforms {
  render_mode: u32,
  skin_mode: u32,
}

@group(0) @binding(0) var<uniform> camera_uniforms: CameraUniforms;
@group(1) @binding(0) var<uniform> general_uniforms: GeneralUniforms;
@group(2) @binding(0) var<storage, read> joint_matrices: array<mat4x4f>;
@group(2) @binding(1) var<storage, read> inverse_bind_matrices: array<mat4x4f>;

@vertex
fn vertexMain(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  var bones = vec4f(0.0, 0.0, 0.0, 0.0);
  let position = vec4f(input.vert_pos.x, input.vert_pos.y, 0.0, 1.0);
  // Get relevant 4 bone matrices
  let joint0 = joint_matrices[input.joints[0]] * inverse_bind_matrices[input.joints[0]];
  let joint1 = joint_matrices[input.joints[1]] * inverse_bind_matrices[input.joints[1]];
  let joint2 = joint_matrices[input.joints[2]] * inverse_bind_matrices[input.joints[2]];
  let joint3 = joint_matrices[input.joints[3]] * inverse_bind_matrices[input.joints[3]];
  // Compute influence of joint based on weight
  let skin_matrix = 
    joint0 * input.weights[0] +
    joint1 * input.weights[1] +
    joint2 * input.weights[2] +
    joint3 * input.weights[3];
  // Bone transformed mesh
  output.Position = select(
    camera_uniforms.projMatrix * camera_uniforms.viewMatrix * camera_uniforms.modelMatrix * position,
    camera_uniforms.projMatrix * camera_uniforms.viewMatrix * camera_uniforms.modelMatrix * skin_matrix * position,
    general_uniforms.skin_mode == 0
  );

  //Get unadjusted world coordinates
  output.world_pos = position.xyz;
  output.joints = vec4f(f32(input.joints.x), f32(input.joints.y), f32(input.joints.z), f32(input.joints.w));
  output.weights = input.weights;
  return output;
}


@fragment
fn fragmentMain(input: VertexOutput) -> @location(0) vec4f {
  switch general_uniforms.render_mode {
    case 1: {
      return input.joints;
    }
    case 2: {
      return input.weights;
    }
    default: {
      return vec4f(255.0, 0.0, 1.0, 1.0); 
    }
  }
}`,Be=new Float32Array([0,1,0,-1,2,1,2,-1,4,1,4,-1,6,1,6,-1,8,1,8,-1,10,1,10,-1,12,1,12,-1]),Me=new Uint32Array([0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1,2,0,0,1,2,0,0,2,0,0,0,2,0,0,0,1,2,3,0,1,2,3,0,2,3,0,0,2,3,0,0]),Ee=new Float32Array([1,0,0,0,1,0,0,0,.5,.5,0,0,.5,.5,0,0,1,0,0,0,1,0,0,0,.5,.5,0,0,.5,.5,0,0,1,0,0,0,1,0,0,0,.5,.5,0,0,.5,.5,0,0,1,0,0,0,1,0,0,0]),te=new Uint16Array([0,1,0,2,1,3,2,3,2,4,3,5,4,5,4,6,5,7,6,7,6,8,7,9,8,9,8,10,9,11,10,11,10,12,11,13,12,13]),Se=()=>({vertices:{vert_pos:{data:Be,format:"float32x2"},joints:{data:Me,format:"uint32x4"},weights:{data:Ee,format:"float32x4"}},indices:te}),Te=(s,e)=>({label:"SkinnedGridRenderer",vertex:{code:s},fragment:{code:e},primitive:{topology:"line-list"}}),ke=async(s,e)=>{let o;(r=>{r[r.NORMAL=0]="NORMAL",r[r.JOINTS=1]="JOINTS",r[r.WEIGHTS=2]="WEIGHTS"})(o||(o={}));let c;(r=>{r[r.ON=0]="ON",r[r.OFF=1]="OFF"})(c||(c={}));const p=window.devicePixelRatio||1;s.width=s.clientWidth*p,s.height=s.clientHeight*p;const u=await new oe().init(),i={cameraX:0,cameraY:-5.1,cameraZ:-14.6,objectScale:1,angle:.2,speed:50,object:"Whale",renderMode:"NORMAL",skinMode:"ON"};e.add(i,"object",["Whale","Skinned Grid"]).onChange(()=>{i.object==="Skinned Grid"?(i.cameraX=-10,i.cameraY=0,i.objectScale=1.27):i.skinMode==="OFF"?(i.cameraX=0,i.cameraY=0,i.cameraZ=-11):(i.cameraX=0,i.cameraY=-5.1,i.cameraZ=-14.6)}),e.add(i,"renderMode",["NORMAL","JOINTS","WEIGHTS"]).onChange(()=>{const r=U.getBuffer(G.buffer),h=r.writeBuffers||[];h.push({data:new Uint32Array([o[i.renderMode]])}),S(r).writeBuffers=h}),e.add(i,"skinMode",["ON","OFF"]).onChange(()=>{i.object==="Whale"&&(i.skinMode==="OFF"?(i.cameraX=0,i.cameraY=0,i.cameraZ=-11):(i.cameraX=0,i.cameraY=-5.1,i.cameraZ=-14.6));const r=U.getBuffer(G.buffer),h=r.writeBuffers||[];h.push({bufferOffset:4,data:new Uint32Array([c[i.skinMode]])}),S(r).writeBuffers=h});const g=e.addFolder("Animation Settings");g.add(i,"angle",.05,.5).step(.05),g.add(i,"speed",10,100).step(10);const x={descriptor:{size:[s.width,s.height],format:"depth24plus"}},B=new Float32Array(48),T={camera_uniforms:{bufferView:B}},G=new Uint32Array(2),M={general_uniforms:{bufferView:G}},b=await fetch("../../../assets/gltf/whale.glb").then(r=>r.arrayBuffer()).then(r=>je(r));b.meshes[0].buildRenderPipeline(J,J);const k=Se(),O=new Uint8Array(320),E=new Uint8Array(320),N={joint_matrices:{bufferView:O},inverse_bind_matrices:{bufferView:E}},n=Te(q,q),d=s.width/s.height,l=a.perspective(2*Math.PI/5,d,.1,100),f=a.ortho(-20,20,-10,10,-100,100);function m(){return i.object!=="Skinned Grid"?l:f}function P(){const r=a.identity();return i.object==="Skinned Grid"?a.translate(r,L.fromValues(i.cameraX*i.objectScale,i.cameraY*i.objectScale,i.cameraZ),r):a.translate(r,L.fromValues(i.cameraX,i.cameraY,i.cameraZ),r),r}function A(){const r=a.identity(),h=L.fromValues(i.objectScale,i.objectScale,i.objectScale);return a.scale(r,h,r),i.object==="Whale"&&a.rotateY(r,Date.now()/1e3*.5,r),r}const C={colorAttachments:[{view:{texture:{context:{canvasId:s.id}}},clearValue:[.3,.3,.3,1],loadOp:"clear",storeOp:"store"}],depthStencilAttachment:{view:{texture:x},depthLoadOp:"clear",depthClearValue:1,depthStoreOp:"store"}};s.id;const y=(r,h)=>{const v=a.identity();a.rotateZ(v,h,r[0]),a.translate(r[0],L.create(4,0,0),v),a.rotateZ(v,h,r[1]),a.translate(r[1],L.create(4,0,0),v),a.rotateZ(v,h,r[2])},I=r=>{const h=[],v=[];for(let _=0;_<r;_++)h.push(a.identity()),v.push(a.identity());y(v,0);const w=v.map(_=>a.inverse(_));return{transforms:h,bindPoses:v,bindPosesInv:w}},R=U.getBuffer(E.buffer),X=R.writeBuffers||[],F=I(5);for(let r=0;r<F.bindPosesInv.length;r++)X.push({bufferOffset:r*64,data:F.bindPosesInv[r]});S(R).writeBuffers=X;const D=new Map,re=(r,h)=>{for(let v=0;v<r.joints.length;v++){const w=r.joints[v];D.has(w)||D.set(w,b.nodes[w].source.getMatrix());const _=D.get(w);if(!_)throw new Error(`Missing original matrix for joint ${w}.`);let j;w===1||w===0?j=a.rotateY(_,-h):w===3||w===4?j=a.rotateX(_,w===3?h:-h):j=a.rotateZ(_,h),b.nodes[w].source.position=a.getTranslation(j),b.nodes[w].source.scale=a.getScaling(j),b.nodes[w].source.rotation=ce.fromMat(j)}},$=[],ie={commandEncoders:[{passEncoders:$}]},ne=(()=>{const r=[],h={...T,...M};for(const w of b.scenes)w.root.renderDrawables(r,h);return{descriptor:C,renderPassObjects:r}})(),se=(()=>{const r={pipeline:n,bindingResources:{...T,...M,...N},vertices:k.vertices,indices:k.indices,draw:{__type__:"DrawIndexed",indexCount:te.length}};return{descriptor:C,renderPassObjects:[r]}})();function Y(){const r=m(),h=P(),v=A(),w=Date.now()/2e4*i.speed,_=Math.sin(w)*i.angle;y(F.transforms,_);const j=U.getBuffer(B.buffer),W=j.writeBuffers||[];W.push({bufferOffset:0,data:r}),W.push({bufferOffset:64,data:h}),W.push({bufferOffset:128,data:v}),S(j).writeBuffers=W;const z=U.getBuffer(O.buffer),Z=z.writeBuffers||[];for(let V=0;V<F.transforms.length;V++)Z.push({bufferOffset:V*64,data:F.transforms[V]});S(z).writeBuffers=Z;for(const V of b.scenes)V.root.updateWorldMatrix();re(b.skins[0],Math.sin(w)*i.angle),b.skins[0].update(6,b.nodes),$.length=0,i.object==="Whale"?$.push(ne):$.push(se),u.submit(ie),requestAnimationFrame(Y)}requestAnimationFrame(Y)},Oe=new ae({width:310}),Ve=document.getElementById("webgpu");ke(Ve,Oe);
