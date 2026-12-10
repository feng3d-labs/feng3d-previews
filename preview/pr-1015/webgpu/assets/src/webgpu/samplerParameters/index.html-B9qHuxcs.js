import"../../../modulepreload-polyfill-B5Qt9EMX.js";import{e as C,W as $,E as y}from"../../../WebGPU-DEkyAQOu.js";import{G as H}from"../../../lil-gui.esm-ItvJbUpV.js";import{m as e}from"../../../wgpu-matrix.module-By3F0x4_.js";import{u as w}from"../../../gui-DYwL7D7A.js";const O=`@group(0) @binding(0) var tex: texture_2d<f32>;

struct Varying {
  @builtin(position) pos: vec4<f32>,
  @location(0) texelCoord: vec2<f32>,
  @location(1) mipLevel: f32,
}

const kMipLevels = 4u;
const baseMipSize = 16;

@vertex
fn vmain(
    @builtin(instance_index) instance_index: u32, // used as mipLevel
    @builtin(vertex_index) vertex_index: u32,
) -> Varying {
    var square = array<vec2<f32>,6>(
        vec2<f32>(0.0, 0.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(1.0, 1.0),
    );
    let uv = square[vertex_index];
    let pos = vec4(uv * 2.0 - vec2(1.0, 1.0), 0.0, 1.0);

    let mipLevel = instance_index;
    let mipSize = f32(1 << (kMipLevels - mipLevel));
    let texelCoord = uv * mipSize;
    return Varying(pos, texelCoord, f32(mipLevel));
}

@fragment
fn fmain(vary: Varying) -> @location(0) vec4<f32> {
    return textureLoad(tex, vec2<i32>(vary.texelCoord), i32(vary.mipLevel));
}
`,A=`struct Config {
  viewProj: mat4x4<f32>,
  animationOffset: vec2<f32>,
  flangeSize: f32,
  highlightFlange: f32,
};
@group(0) @binding(0) var<uniform> config: Config;
@group(0) @binding(1) var<storage, read> matrices: array<mat4x4<f32>>;
@group(0) @binding(2) var samp: sampler;
@group(0) @binding(3) var tex: texture_2d<f32>;

struct Varying {
  @builtin(position) pos: vec4<f32>,
  @location(0) uv: vec2<f32>,
}

override kTextureBaseSize: f32;
override kViewportSize: f32;

@vertex
fn vmain(
    @builtin(instance_index) instance_index: u32,
    @builtin(vertex_index) vertex_index: u32,
) -> Varying {
    let flange = config.flangeSize;
    var uvs = array<vec2<f32>,6>(
        vec2(-flange, -flange),
        vec2(-flange, 1.0 + flange),
        vec2(1.0 + flange, -flange),
        vec2(1.0 + flange, -flange),
        vec2(-flange, 1.0 + flange),
        vec2(1.0 + flange, 1.0 + flange),
    );
  // Default size (if matrix is the identity) makes 1 texel = 1 pixel.
    let radius = (1.0 + 2.0 * flange) * kTextureBaseSize / kViewportSize;
    var positions = array<vec2<f32>,6>(
        vec2(-radius, -radius),
        vec2(-radius, radius),
        vec2(radius, -radius),
        vec2(radius, -radius),
        vec2(-radius, radius),
        vec2(radius, radius),
    );

    let modelMatrix = matrices[instance_index];
    let pos = config.viewProj * modelMatrix * vec4<f32>(positions[vertex_index] + config.animationOffset, 0.0, 1.0);
    return Varying(pos, uvs[vertex_index]);
}

@fragment
fn fmain(vary: Varying) -> @location(0) vec4<f32> {
    let uv = vary.uv;
    var color = textureSample(tex, samp, uv);

    let outOfBounds = uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0;
    if config.highlightFlange > 0.0 && outOfBounds {
        color += vec4(0.7, 0.0, 0.0, 0.0);
    }

    return color;
}

`,J=new Float32Array([...e.scale(e.rotationZ(Math.PI/16),[2,2,1]),...e.scale(e.identity(),[2,2,1]),...e.scale(e.rotationX(-Math.PI*.3),[2,2,1]),...e.scale(e.rotationX(-Math.PI*.42),[2,2,1]),...e.rotationZ(Math.PI/16),...e.identity(),...e.rotationX(-Math.PI*.3),...e.rotationX(-Math.PI*.42),...e.scale(e.rotationZ(Math.PI/16),[.9,.9,1]),...e.scale(e.identity(),[.9,.9,1]),...e.scale(e.rotationX(-Math.PI*.3),[.9,.9,1]),...e.scale(e.rotationX(-Math.PI*.42),[.9,.9,1]),...e.scale(e.rotationZ(Math.PI/16),[.3,.3,1]),...e.scale(e.identity(),[.3,.3,1]),...e.scale(e.rotationX(-Math.PI*.3),[.3,.3,1])]),K=async(f,l)=>{const _={flangeLogSize:1,highlightFlange:!1,animation:.1},r={..._},j=()=>{const t=performance.now()/1e3*.5,i=new Float32Array([Math.cos(t)*r.animation,Math.sin(t)*r.animation,(2**r.flangeLogSize-1)/2,Number(r.highlightFlange)]);y.getBuffer(m.buffer).writeBuffers?y.getBuffer(m.buffer).writeBuffers.push({bufferOffset:64,data:i}):C(y.getBuffer(m.buffer)).writeBuffers=[{bufferOffset:64,data:i}]},S={addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",lodMinClamp:0,lodMaxClamp:4,maxAnisotropy:1},k={...S},a=C(k);{const t={initial(){Object.assign(r,_),Object.assign(a,S),w(l)},checkerboard(){Object.assign(r,{flangeLogSize:10}),Object.assign(a,{addressModeU:"repeat",addressModeV:"repeat"}),w(l)},smooth(){Object.assign(a,{magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"}),w(l)},crunchy(){Object.assign(a,{magFilter:"nearest",minFilter:"nearest",mipmapFilter:"nearest"}),w(l)}},i=l.addFolder("Presets");i.open(),i.add(t,"initial").name("reset to initial"),i.add(t,"checkerboard").name("checkered floor"),i.add(t,"smooth").name("smooth (linear)"),i.add(t,"crunchy").name("crunchy (nearest)");const o=l.addFolder("Plane settings");o.open(),o.add(r,"flangeLogSize",0,10,.1).name("size = 2**"),o.add(r,"highlightFlange"),o.add(r,"animation",0,.5);{const n=l.addFolder("GPUSamplerDescriptor");n.open();const d=["clamp-to-edge","repeat","mirror-repeat"];n.add(a,"addressModeU",d),n.add(a,"addressModeV",d);const L=["nearest","linear"];n.add(a,"magFilter",L),n.add(a,"minFilter",L);const N=["nearest","linear"];n.add(a,"mipmapFilter",N);const I=n.add(a,"lodMinClamp",0,4,.1),B=n.add(a,"lodMaxClamp",0,4,.1);I.onChange(c=>{a.lodMaxClamp<c&&B.setValue(c)}),B.onChange(c=>{a.lodMinClamp>c&&I.setValue(c)});{const c=n.addFolder('maxAnisotropy (set only if all "linear")');c.open(),c.add(a,"maxAnisotropy",1,16,1)}}}const v=200,u=4,g=Math.floor(v/u),b=g-2,R=600*devicePixelRatio,G=Math.floor(R/v)*v/devicePixelRatio;f.style.imageRendering="pixelated",f.width=f.height=v,f.style.minWidth=f.style.maxWidth=`${G}px`;const U=await new $().init(),V=4,M=16,T=[[255,255,255,255],[30,136,229,255],[255,193,7,255],[216,27,96,255]],F=[];for(let t=0;t<V;++t){const i=2**(V-t),o=new Uint8Array(i*i*4);for(let n=0;n<i;++n)for(let d=0;d<i;++d)o.set((d+n)%2?T[t]:[0,0,0,255],(n*i+d)*4);F.push({__type__:"TextureDataSource",mipLevel:t,data:o,dataLayout:{width:i},size:[i,i]})}const P={descriptor:{format:"rgba8unorm",size:[M,M],mipLevelCount:4},sources:F},x={vertex:{code:O},fragment:{code:O}},X={vertex:{code:A,constants:{kTextureBaseSize:M,kViewportSize:b}},fragment:{code:A}},z=3,q=e.translate(e.perspective(2*Math.atan(1/z),1,.1,100),[0,0,-z]),m=new Uint8Array(128);C(y.getBuffer(m.buffer)).writeBuffers=[{data:q}];const W=J,Y={colorAttachments:[{view:{texture:{context:{canvasId:f.id}}},clearValue:[.2,.2,.2,1]}]},p=[],E={config:{bufferView:m},matrices:{bufferView:W},samp:k,tex:{texture:P}};for(let t=0;t<u**2-1;++t){const i=g*(t%u)+1,o=g*Math.floor(t/u)+1;p.push({viewport:{isYup:!1,x:i,y:o,width:b,height:b,minDepth:0,maxDepth:1},pipeline:X,bindingResources:E,draw:{__type__:"DrawVertex",vertexCount:6,instanceCount:1,firstVertex:0,firstInstance:t}})}const h={tex:{texture:P}},s=(u-1)*g+1;p.push({viewport:{isYup:!1,x:s,y:s,width:32,height:32,minDepth:0,maxDepth:1},pipeline:x,bindingResources:h,draw:{__type__:"DrawVertex",vertexCount:6,instanceCount:1,firstVertex:0,firstInstance:0}}),p.push({viewport:{isYup:!1,x:s+32,y:s,width:16,height:16,minDepth:0,maxDepth:1},pipeline:x,bindingResources:h,draw:{__type__:"DrawVertex",vertexCount:6,instanceCount:1,firstVertex:0,firstInstance:1}}),p.push({viewport:{isYup:!1,x:s+32,y:s+16,width:8,height:8,minDepth:0,maxDepth:1},pipeline:x,bindingResources:h,draw:{__type__:"DrawVertex",vertexCount:6,instanceCount:1,firstVertex:0,firstInstance:3}}),p.push({viewport:{isYup:!1,x:s+32,y:s+24,width:4,height:4,minDepth:0,maxDepth:1},pipeline:x,bindingResources:h,draw:{__type__:"DrawVertex",vertexCount:6,instanceCount:1,firstVertex:0,firstInstance:2}});const Z={commandEncoders:[{passEncoders:[{descriptor:Y,renderPassObjects:p}]}]};function D(){j(),U.submit(Z),requestAnimationFrame(D)}requestAnimationFrame(D)},Q=new H({width:280}),ee=document.getElementById("webgpu");K(ee,Q);
