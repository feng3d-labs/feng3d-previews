import"../../../modulepreload-polyfill-B5Qt9EMX.js";import{W as _,e as F}from"../../../WebGPU-BjyBB4Qu.js";import{G as R}from"../../../dat.gui.module-B9fl51kX.js";import{v as g,m as v}from"../../../wgpu-matrix.module-By3F0x4_.js";import{m as q}from"../../../teapot-DvTi_ZX1.js";import{c as z}from"../../../sphere-DD8yU0o-.js";import{g as G}from"../../../solidColorLit.tsl-BrXLQSp4.js";import"../../../_commonjsHelpers-CqkleIqs.js";import"../../../utils-P0f8cV37.js";import"../../../mat4-B_SAYOEl.js";import"../../../normalize-BEnO4XAG.js";import"../../../dot-DLjF53QN.js";function D(t,i,f=[0,0,0]){const{positions:m,normals:e,triangles:s}=t,c=m.map(r=>r.map((l,w)=>l*i+f[w%3])),n=new Float32Array(c.length*6);for(let r=0;r<c.length;++r)n.set(c[r],6*r),n.set(e[r],6*r+3);const a=new Uint32Array(s.length*3);for(let r=0;r<s.length;++r)a.set(s[r],3*r);return{vertices:n,indices:a}}function U(t,i=32,f=16,m=0){const{vertices:e,indices:s}=z(t,i,f,m),c=e.length/8,n=new Float32Array(c*6);for(let a=0;a<c;++a){const r=a*8,l=a*6;n.set(e.subarray(r,r+6),l)}return{vertices:n,indices:new Uint32Array(s)}}function W({vertices:t,indices:i}){const f=new Float32Array(i.length*6),m=new Uint32Array(i.length);for(let e=0;e<i.length;e+=3){const s=[];for(let n=0;n<3;++n){const r=i[e+n]*6,l=(e+n)*6,w=t.subarray(r,r+3);f.set(w,l),s.push(w),m[e+n]=e+n}const c=g.normalize(g.cross(g.normalize(g.subtract(s[1],s[0])),g.normalize(g.subtract(s[2],s[1]))));for(let n=0;n<3;++n){const a=(e+n)*6;f.set(c,a+3)}}return{vertices:f,indices:m}}const H={teapot:D(q,1.5),sphere:U(20),jewel:W(U(20,5,3)),rock:W(U(20,32,16,.1))};function O(t,i){return t===void 0?(i=1,t=0):i===void 0&&(i=t,t=0),Math.random()*(i-t)+t}function X(t,i){return Math.floor(O(t,i))}function Y(){return[O(),O(),O(),1]}function $(t){return t[X(t.length)]}const S=`struct Uniforms {
  worldViewProjectionMatrix: mat4x4f,
  worldMatrix: mat4x4f,
  color: vec4f,
};

struct LineUniforms {
  stride: u32,
  thickness: f32,
  alphaThreshold: f32,
};

struct VSOut {
  @builtin(position) position: vec4f,
};

@group(0) @binding(0) var<uniform> uni: Uniforms;
@group(0) @binding(1) var<storage, read> positions: array<f32>;
@group(0) @binding(2) var<storage, read> indices: array<u32>;
@group(0) @binding(3) var<uniform> line: LineUniforms;

@vertex fn vsIndexedU32(@builtin(vertex_index) vNdx: u32) -> VSOut {
  // indices make a triangle so for every 3 indices we need to output
  // 6 values
  let triNdx = vNdx / 6;
  // 0 1 0 1 0 1  0 1 0 1 0 1  vNdx % 2
  // 0 0 1 1 2 2  3 3 4 4 5 5  vNdx / 2
  // 0 1 1 2 2 3  3 4 4 5 5 6  vNdx % 2 + vNdx / 2
  // 0 1 1 2 2 0  0 1 1 2 2 0  (vNdx % 2 + vNdx / 2) % 3
  let vertNdx = (vNdx % 2 + vNdx / 2) % 3;
  let index = indices[triNdx * 3 + vertNdx];

  // note:
  //
  // * if your indices are U16 you could use this
  //
  //    let indexNdx = triNdx * 3 + vertNdx;
  //    let twoIndices = indices[indexNdx / 2];  // indices is u32 but we want u16
  //    let index = (twoIndices >> ((indexNdx & 1) * 16)) & 0xFFFF;
  //
  // * if you're not using indices you could use this
  //
  //    let index = triNdx * 3 + vertNdx;

  let pNdx = index * line.stride;
  let position = vec4f(positions[pNdx], positions[pNdx + 1], positions[pNdx + 2], 1);

  var vOut: VSOut;
  vOut.position = uni.worldViewProjectionMatrix * position;
  return vOut;
}

@fragment fn fs() -> @location(0) vec4f {
  return uni.color + vec4f(0.5);
}

struct BarycentricCoordinateBasedVSOutput {
  @builtin(position) position: vec4f,
  @location(0) barycenticCoord: vec3f,
};

@vertex fn vsIndexedU32BarycentricCoordinateBasedLines(
  @builtin(vertex_index) vNdx: u32
) -> BarycentricCoordinateBasedVSOutput {
  let vertNdx = vNdx % 3;
  let index = indices[vNdx];

  // note:
  //
  // * if your indices are U16 you could use this
  //
  //    let twoIndices = indices[vNdx / 2];  // indices is u32 but we want u16
  //    let index = (twoIndices >> ((vNdx & 1) * 16)) & 0xFFFF;
  //
  // * if you're not using indices you could use this
  //
  //    let index = vNdx;

  let pNdx = index * line.stride;
  let position = vec4f(positions[pNdx], positions[pNdx + 1], positions[pNdx + 2], 1);

  var vsOut: BarycentricCoordinateBasedVSOutput;
  vsOut.position = uni.worldViewProjectionMatrix * position;

  // emit a barycentric coordinate
  vsOut.barycenticCoord = vec3f(0);
  vsOut.barycenticCoord[vertNdx] = 1.0;
  return vsOut;
}

fn edgeFactor(bary: vec3f) -> f32 {
  let d = fwidth(bary);
  let a3 = smoothstep(vec3f(0.0), d * line.thickness, bary);
  return min(min(a3.x, a3.y), a3.z);
}

@fragment fn fsBarycentricCoordinateBasedLines(
  v: BarycentricCoordinateBasedVSOutput
) -> @location(0) vec4f {
  let a = 1.0 - edgeFactor(v.barycenticCoord);
  if (a < line.alphaThreshold) {
    discard;
  }

  return vec4((uni.color.rgb + 0.5) * a, a);
}
`,J=async(t,i)=>{const f=window.devicePixelRatio||1;t.width=t.clientWidth*f,t.height=t.clientHeight*f;const m=await new _().init(),e={barycentricCoordinatesBased:!1,thickness:2,alphaThreshold:.5,animate:!0,lines:!0,depthBias:1,depthBiasSlopeScale:.5,models:!0},s=Object.values(H).map(o=>({vertices:o.vertices,indices:o.indices,vertexAttributes:{position:{data:o.vertices,format:"float32x3",offset:0,arrayStride:24},normal:{data:o.vertices,format:"float32x3",offset:12,arrayStride:24}}}));let c;function n(){c={label:"lit pipeline",vertex:{code:G().vertex},fragment:{code:G().fragment},primitive:{cullFace:"back"},depthStencil:{depthWriteEnabled:!0,depthCompare:"less",depthBias:e.depthBias,depthBiasSlopeScale:e.depthBiasSlopeScale}}}n();const a={label:"wireframe pipeline",vertex:{code:S,entryPoint:"vsIndexedU32"},fragment:{code:S,entryPoint:"fs"},primitive:{topology:"line-list"},depthStencil:{depthWriteEnabled:!0,depthCompare:"less-equal"}},r={label:"barycentric coordinates based wireframe pipeline",vertex:{code:S,entryPoint:"vsIndexedU32BarycentricCoordinateBasedLines"},fragment:{code:S,entryPoint:"fsBarycentricCoordinateBasedLines",targets:[{blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}}}]},primitive:{topology:"triangle-list"},depthStencil:{depthWriteEnabled:!0,depthCompare:"less-equal"}},l=[],w=200;for(let o=0;o<w;++o){const u={value:{color:Y()}},p=$(s),x={uni:u},h=new Float32Array(4),y=new Uint32Array(h.buffer),b={bufferView:h,stride:void 0,thickness:void 0,alphaThreshold:void 0};y[0]=6;const M={uni:u,positions:{bufferView:p.vertices},indices:{bufferView:p.indices},line:b},k={uni:u,positions:{bufferView:p.vertices},indices:{bufferView:p.indices},line:b};l.push({uniformBuffer:u,lineUniformValues:h,lineUniformBuffer:b,litBindGroup:x,wireframeBindGroups:[M,k],model:p})}const L={label:"our basic canvas renderPass",colorAttachments:[{view:{texture:{context:{canvasId:t.id}}},clearValue:[.3,.3,.3,1],loadOp:"clear",storeOp:"store"}],depthStencilAttachment:{view:void 0,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}};i.add(e,"barycentricCoordinatesBased").onChange(j),i.add(e,"lines").onChange(C),i.add(e,"models").onChange(C),i.add(e,"animate");const B=[],A={descriptor:L},T={commandEncoders:[{passEncoders:[A]}]};function j(){B.forEach(o=>o.remove()),B.length=0,e.barycentricCoordinatesBased?B.push(i.add(e,"thickness",0,10).onChange(P),i.add(e,"alphaThreshold",0,1).onChange(P)):B.push(i.add(e,"depthBias",-3,3,1).onChange(n),i.add(e,"depthBiasSlopeScale",-1,1,.05).onChange(n)),C()}j();function P(){l.forEach(({lineUniformBuffer:o,lineUniformValues:u})=>{o.thickness=e.thickness,o.alphaThreshold=e.alphaThreshold})}P();function C(){const o=[];if(l.forEach(({uniformBuffer:u,litBindGroup:p,model:{vertexAttributes:x,indices:h}},y)=>{e.models&&o.push({pipeline:c,bindingResources:p,vertices:x,indices:h,draw:{__type__:"DrawIndexed",indexCount:h.length}})}),e.lines){const[u,p,x]=e.barycentricCoordinatesBased?[1,1,r]:[0,2,a];l.forEach(({wireframeBindGroups:h,model:{indices:y}})=>{o.push({pipeline:x,bindingResources:h[u],draw:{__type__:"DrawVertex",vertexCount:y.length*p}})})}F(A).renderPassObjects=o}C();let V=0;function I(o){e.animate&&(V=o*.001);const u=60*Math.PI/180,p=t.clientWidth/t.clientHeight,x=v.perspective(u,p,.1,1e3),h=v.lookAt([-300,0,300],[0,0,0],[0,1,0]),y=v.multiply(x,h);l.forEach(({uniformBuffer:b,litBindGroup:M,model:{vertexAttributes:k,indices:Z}},N)=>{const d=v.identity();v.translate(d,[0,0,Math.sin(N*3.721+V*.1)*200],d),v.rotateX(d,N*4.567,d),v.rotateY(d,N*2.967,d),v.translate(d,[0,0,Math.sin(N*9.721+V*.1)*200],d),v.rotateX(d,V*.53+N,d);const E=b.value.worldViewProjectionMatrix||new Float32Array(16);v.multiply(y,d,E),F(b.value).worldViewProjectionMatrix=E.subarray(),F(b.value).worldMatrix=d}),m.submit(T),requestAnimationFrame(I)}requestAnimationFrame(I)},K=new R({width:310}),Q=document.getElementById("webgpu");J(Q,K);
