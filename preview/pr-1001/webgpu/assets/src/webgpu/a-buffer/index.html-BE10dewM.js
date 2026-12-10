import"../../../modulepreload-polyfill-B5Qt9EMX.js";import{s as ue,u as me,v as T,d as fe,h as o,i as pe,j as $,a as he,l as a,k as i,g as ge,m as xe,n as we,c as s,f as ye,r as ve,W as be,e as D}from"../../../WebGPU-BjyBB4Qu.js";import{G as Le}from"../../../dat.gui.module-B9fl51kX.js";import{m as x,v as S}from"../../../wgpu-matrix.module-By3F0x4_.js";import{m as P}from"../../../teapot-DvTi_ZX1.js";import{m as Se}from"../../../mat4-B_SAYOEl.js";import"../../../_commonjsHelpers-CqkleIqs.js";import"../../../utils-P0f8cV37.js";const X=`struct Uniforms {
  modelViewProjectionMatrix: mat4x4f,
  maxStorableFragments: u32,
  targetWidth: u32,
};

struct SliceInfo {
  sliceStartY: i32
};

struct Heads {
  numFragments: u32,
  data: array<u32>
};

struct LinkedListElement {
  color: vec4f,
  depth: f32,
  next: u32
};

struct LinkedList {
  data: array<LinkedListElement>
};

@binding(0) @group(0) var<uniform> uniforms: Uniforms;
@binding(1) @group(0) var<storage, read_write> heads: Heads;
@binding(2) @group(0) var<storage, read_write> linkedList: LinkedList;
@binding(3) @group(0) var<uniform> sliceInfo: SliceInfo;

// Output a full screen quad
@vertex
fn main_vs(@builtin(vertex_index) vertIndex: u32) -> @builtin(position) vec4f {
  const position = array<vec2f, 6>(
    vec2(-1.0, -1.0),
    vec2(1.0, -1.0),
    vec2(1.0, 1.0),
    vec2(-1.0, -1.0),
    vec2(1.0, 1.0),
    vec2(-1.0, 1.0),
  );
  
  return vec4(position[vertIndex], 0.0, 1.0);
}

@fragment
fn main_fs(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let fragCoords = vec2i(position.xy);
  let headsIndex = u32(fragCoords.y - sliceInfo.sliceStartY) * uniforms.targetWidth + u32(fragCoords.x);

  // The maximum layers we can process for any pixel
  const maxLayers = 12u;

  var layers: array<LinkedListElement, maxLayers>;

  var numLayers = 0u;
  var elementIndex = heads.data[headsIndex];

  // copy the list elements into an array up to the maximum amount of layers
  while elementIndex != 0xFFFFFFFFu && numLayers < maxLayers {
    layers[numLayers] = linkedList.data[elementIndex];
    numLayers++;
    elementIndex = linkedList.data[elementIndex].next;
  }

  if numLayers == 0u {
    discard;
  }
  
  // sort the fragments by depth
  for (var i = 1u; i < numLayers; i++) {
    let toInsert = layers[i];
    var j = i;

    while j > 0u && toInsert.depth > layers[j - 1u].depth {
      layers[j] = layers[j - 1u];
      j--;
    }

    layers[j] = toInsert;
  }

  // pre-multiply alpha for the first layer
  var color = vec4(layers[0].color.a * layers[0].color.rgb, layers[0].color.a);

  // blend the remaining layers
  for (var i = 1u; i < numLayers; i++) {
    let mixed = mix(color.rgb, layers[i].color.rgb, layers[i].color.aaa);
    color = vec4(mixed, color.a);
  }

  return color;
}
`,A=125,w=A/4;let z=null;function Z(){if(z===null){const I=ue("Uniforms",{modelViewProjectionMatrix:Se,maxStorableFragments:o,targetWidth:o})(me("uniforms",0,0)),c=T(fe("position",0)),l=o(pe("gl_InstanceID")),y=o($("instance",{interpolation:"flat",location:0})),d=he("main_vs",()=>{const n=a("row",l.divide(o(2))),u=a("col",l.modulo(o(2))),_=a("rowOdd",i(n.modulo(o(2)))),m=a("xOffset",i(-A/2).add(i(w/2)).add(i(2*w).multiply(i(u))).add(_.multiply(i(w)))),E=a("zOffset",i(-A/2).add(i(w/2)).add(i(2)).add(i(n).multiply(i(w)))),F=a("offsetPos",T(c.x.add(m),c.y,c.z.add(E),c.w));ge.assign(I.modelViewProjectionMatrix.multiply(F)),xe(y,l)}),C=we(s,[s(1,0,0),s(0,1,0),s(0,0,1),s(1,0,1),s(1,1,0),s(0,1,1)]),v=ye("main_fs",()=>{const n=o($("instance",{interpolation:"flat",location:0})),u=a("color",C.index(n.modulo(o(6))));ve(T(u,1))});z={vertex:d.toWGSL(),fragment:v.toWGSL(d)}}return z}const J=`struct Uniforms {
  modelViewProjectionMatrix: mat4x4f,
  maxStorableFragments: u32,
  targetWidth: u32,
};

struct SliceInfo {
  sliceStartY: i32
};

struct Heads {
  numFragments: atomic<u32>,
  data: array<atomic<u32>>
};

struct LinkedListElement {
  color: vec4f,
  depth: f32,
  next: u32
};

struct LinkedList {
  data: array<LinkedListElement>
};

@binding(0) @group(0) var<uniform> uniforms: Uniforms;
@binding(1) @group(0) var<storage, read_write> heads: Heads;
@binding(2) @group(0) var<storage, read_write> linkedList: LinkedList;
@binding(3) @group(0) var opaqueDepthTexture: texture_depth_2d;
@binding(4) @group(0) var<uniform> sliceInfo: SliceInfo;

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) @interpolate(flat) instance: u32
};

@vertex
fn main_vs(@location(0) position: vec4f, @builtin(instance_index) instance: u32) -> VertexOutput {
  var output: VertexOutput;

  // distribute instances into a staggered 4x4 grid
  const gridWidth = 125.0;
  const cellSize = gridWidth / 4.0;
  let row = instance / 2u;
  let col = instance % 2u;

  let xOffset = -gridWidth / 2.0 + cellSize / 2.0 + 2.0 * cellSize * f32(col) + f32(row % 2u == 0u) * cellSize;
  let zOffset = -gridWidth / 2.0 + cellSize / 2.0 + 2.0 + f32(row) * cellSize;

  let offsetPos = vec4(position.x + xOffset, position.y, position.z + zOffset, position.w);

  output.position = uniforms.modelViewProjectionMatrix * offsetPos;
  output.instance = instance;

  return output;
}

@fragment
fn main_fs(@builtin(position) position: vec4f, @location(0) @interpolate(flat) instance: u32) {
  const colors = array<vec3f,6>(
    vec3(1.0, 0.0, 0.0),
    vec3(0.0, 1.0, 0.0),
    vec3(0.0, 0.0, 1.0),
    vec3(1.0, 0.0, 1.0),
    vec3(1.0, 1.0, 0.0),
    vec3(0.0, 1.0, 1.0),
  );

  let fragCoords = vec2i(position.xy);
  let opaqueDepth = textureLoad(opaqueDepthTexture, fragCoords, 0);

  // reject fragments behind opaque objects
  if position.z >= opaqueDepth {
    discard;
  }

  // The index in the heads buffer corresponding to the head data for the fragment at
  // the current location.
  let headsIndex = u32(fragCoords.y - sliceInfo.sliceStartY) * uniforms.targetWidth + u32(fragCoords.x);

  // The index in the linkedList buffer at which to store the new fragment
  let fragIndex = atomicAdd(&heads.numFragments, 1u);

  // If we run out of space to store the fragments, we just lose them
  if fragIndex < uniforms.maxStorableFragments {
    let lastHead = atomicExchange(&heads.data[headsIndex], fragIndex);
    linkedList.data[fragIndex].depth = position.z;
    linkedList.data[fragIndex].next = lastHead;
    linkedList.data[fragIndex].color = vec4(colors[(instance + 3u) % 6u], 0.3);
  }
}
`,Pe=async(e,I)=>{function c(p,M){return Math.ceil(p/M)*M}const l=window.devicePixelRatio||1;e.width=e.clientWidth*l,e.height=e.clientHeight*l;const y=await new be().init(),d={canvasId:e.id,configuration:{alphaMode:"opaque"}},v={memoryStrategy:new URLSearchParams(window.location.search).get("memoryStrategy")||"multipass"},n={position:{data:new Float32Array(P.positions.flat()),format:"float32x3",arrayStride:12}},u=new Uint16Array(P.triangles.flat()),_=c(16*Float32Array.BYTES_PER_ELEMENT+2*Uint32Array.BYTES_PER_ELEMENT,16),m={bufferView:new Uint8Array(_),value:{modelViewProjectionMatrix:void 0,maxStorableFragments:0,targetWidth:0}},E={vertex:{code:Z().vertex},fragment:{code:Z().fragment},primitive:{topology:"triangle-list"},depthStencil:{depthWriteEnabled:!0,depthCompare:"less"},label:"opaquePipeline"},F={vertex:{code:J},fragment:{code:J,targets:[{writeMask:[!1,!1,!1,!1]}]},primitive:{topology:"triangle-list"},label:"translucentPipeline"},K={colorAttachments:[{loadOp:"load",storeOp:"store",view:{texture:{context:d}}}],label:"translucentPassDescriptor"},Q={vertex:{code:X},fragment:{code:X,targets:[{blend:{color:{srcFactor:"one",operation:"add",dstFactor:"one-minus-src-alpha"},alpha:{}}}]},primitive:{topology:"triangle-list"},label:"compositePipeline"},ee={colorAttachments:[{view:{texture:{context:d}},loadOp:"load",storeOp:"store"}],label:"compositePassDescriptor"},U=()=>{let p=window.devicePixelRatio;v.memoryStrategy==="clamp-pixel-ratio"&&(p=Math.min(window.devicePixelRatio,3)),e.width=e.clientWidth*p,e.height=e.clientHeight*p;const B={label:"depthTextureView",texture:{descriptor:{size:[e.width,e.height],format:"depth24plus",label:"depthTexture"}}},Y=4,ie=5*Float32Array.BYTES_PER_ELEMENT+Number(Uint32Array.BYTES_PER_ELEMENT),H=e.width*Y*ie,oe=Math.floor(y.device.limits.maxStorageBufferBindingSize/H),O=Math.ceil(e.height/oe),r=Math.ceil(e.height/O),re=r*H,ne={bufferView:new Uint8Array(re)},j=[];for(let t=0;t<O;++t)j[t]={sliceStartY:t*r};const G={bufferView:new Uint32Array(1+e.width*r),value:{numFragments:void 0,data:void 0}},N=new Uint32Array(1+e.width*r);N.fill(4294967295);const V={uniforms:m,heads:G,linkedList:ne,opaqueDepthTexture:B,sliceInfo:{value:{sliceStartY:void 0}}},ae={colorAttachments:[{view:{texture:{context:d}},clearValue:[0,0,0,1],loadOp:"clear",storeOp:"store"}],depthStencilAttachment:{view:B,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"},label:"opaquePassDescriptor"};function se(){const t=e.width/e.height,b=x.perspective(2*Math.PI/5,t,1,2e3),L=S.fromValues(0,1,0),g=S.fromValues(0,0,0),f=S.fromValues(0,5,-100),W=Math.PI*(Date.now()/5e3),k=x.rotateY(x.translation(g),W);S.transformMat4(f,k,f);const de=x.lookAt(f,g,L);return x.multiply(b,de)}const h=[],ce={descriptor:ae,renderPassObjects:[{pipeline:E,bindingResources:V,vertices:n,indices:u,draw:{__type__:"DrawIndexed",indexCount:P.triangles.length*3,instanceCount:8}}]};h.push(ce);for(let t=0;t<O;++t){h.push({__type__:"CopyBufferToBuffer",source:N,destination:G.bufferView});const b=0,L=t*r,g=e.width,f=Math.min((t+1)*r,e.height)-t*r,W={descriptor:K,renderPassObjects:[{scissorRect:{x:b,y:L,width:g,height:f},pipeline:F,bindingResources:{...V,sliceInfo:{value:j[t]}},vertices:n,indices:u,draw:{__type__:"DrawIndexed",indexCount:P.triangles.length*3,instanceCount:8}}]};h.push(W);const k={descriptor:ee,renderPassObjects:[{scissorRect:{x:b,y:L,width:g,height:f},pipeline:Q,bindingResources:{...V,sliceInfo:{value:j[t]}},draw:{__type__:"DrawVertex",vertexCount:6}}]};h.push(k)}const le={commandEncoders:[{passEncoders:h}]};return D(m.value).maxStorableFragments=Y*e.width*r,D(m.value).targetWidth=e.width,function(){D(m.value).modelViewProjectionMatrix=se(),y.submit(le)}};let q=U();const te=()=>{q=U()};I.add(v,"memoryStrategy",["multipass","clamp-pixel-ratio"]).onFinishChange(te);function R(){q(),requestAnimationFrame(R)}requestAnimationFrame(R)},Ie=new Le({width:310}),_e=document.getElementById("webgpu");Pe(_e,Ie);
