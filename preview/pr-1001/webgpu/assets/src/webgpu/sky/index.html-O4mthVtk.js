import"../../../modulepreload-polyfill-B5Qt9EMX.js";import{e as a,W as R,D as g}from"../../../WebGPU-BjyBB4Qu.js";import{G as E}from"../../../dat.gui.module-B9fl51kX.js";import{m as n}from"../../../wgpu-matrix.module-By3F0x4_.js";const F=`struct Uniforms {
    modelMatrix: mat4x4f,
    modelViewMatrix: mat4x4f,
    projectionMatrix: mat4x4f,
    viewMatrix: mat4x4f,
    cameraPosition: vec3f,
    sunPosition: vec3f,
    rayleigh: f32,
    turbidity: f32,
    mieCoefficient: f32,
    up: vec3f,
    mieDirectionalG: f32,
}

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

struct FragmentInput {
    @location(0) vWorldPosition: vec3f,
    @location(1) vSunDirection: vec3f,
    @location(2) vSunfade: f32,
    @location(3) vBetaR: vec3f,
    @location(4) vBetaM: vec3f,
    @location(5) vSunE: f32,
}

const pi: f32 = 3.141592653589793238462643383279502884197169;
const n: f32 = 1.0003;
const N: f32 = 2.545e25;
const rayleighZenithLength: f32 = 8.4e3;
const mieZenithLength: f32 = 1.25e3;
const sunAngularDiameterCos: f32 = 0.999956676946448443553574619906976478926848692873900859324;
const THREE_OVER_SIXTEENPI: f32 = 0.05968310365946075;
const ONE_OVER_FOURPI: f32 = 0.07957747154594767;

fn rayleighPhase(cosTheta: f32) -> f32 {
    return THREE_OVER_SIXTEENPI * (1.0 + pow(cosTheta, 2.0));
}

fn hgPhase(cosTheta: f32, g: f32) -> f32 {
    let g2 = pow(g, 2.0);
    let inverse = 1.0 / pow(1.0 - 2.0 * g * cosTheta + g2, 1.5);
    return ONE_OVER_FOURPI * ((1.0 - g2) * inverse);
}

fn sRGBTransferOETF(value: vec3f) -> vec3f {
    let threshold = vec3f(0.0031308);
    let linear = value * 12.92;
    let nonlinear = pow(value, vec3f(0.41666)) * 1.055 - vec3f(0.055);
    return select(nonlinear, linear, value <= threshold);
}

fn linearToOutputTexel(value: vec4f) -> vec4f {
    return vec4f(sRGBTransferOETF(value.rgb), value.a);
}

@fragment
fn main(input: FragmentInput) -> @location(0) vec4f {
    let direction = normalize(input.vWorldPosition - uniforms.cameraPosition);
    let zenithAngle = acos(max(0.0, dot(uniforms.up, direction)));
    let inverse = 1.0 / (cos(zenithAngle) + 0.15 * pow(93.885 - ((zenithAngle * 180.0) / pi), -1.253));
    let sR = rayleighZenithLength * inverse;
    let sM = mieZenithLength * inverse;
    let Fex = exp(-(input.vBetaR * sR + input.vBetaM * sM));
    let cosTheta = dot(direction, input.vSunDirection);
    let rPhase = rayleighPhase(cosTheta * 0.5 + 0.5);
    let betaRTheta = input.vBetaR * rPhase;
    let mPhase = hgPhase(cosTheta, uniforms.mieDirectionalG);
    let betaMTheta = input.vBetaM * mPhase;
    var Lin = pow(input.vSunE * ((betaRTheta + betaMTheta) / (input.vBetaR + input.vBetaM)) * (1.0 - Fex), vec3f(1.5));
    Lin *= mix(vec3f(1.0), pow(input.vSunE * ((betaRTheta + betaMTheta) / (input.vBetaR + input.vBetaM)) * Fex, vec3f(1.0 / 2.0)), clamp(pow(1.0 - dot(uniforms.up, input.vSunDirection), 5.0), 0.0, 1.0));
    let theta = acos(direction.y);
    let phi = atan2(direction.z, direction.x);
    let uv = vec2f(phi, theta) / vec2f(2.0 * pi, pi) + vec2f(0.5, 0.0);
    var L0 = vec3f(0.1) * Fex;
    let sundisk = smoothstep(sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta);
    L0 += (input.vSunE * 19000.0 * Fex) * sundisk;
    let texColor = (Lin + L0) * 0.04 + vec3f(0.0, 0.0003, 0.00075);
    let retColor = pow(texColor, vec3f(1.0 / (1.2 + (1.2 * input.vSunfade))));
    var fragColor = vec4f(retColor, 1.0);
    fragColor = linearToOutputTexel(fragColor);
    return fragColor;
}

`,T=`struct Uniforms {
    modelMatrix: mat4x4f,
    modelViewMatrix: mat4x4f,
    projectionMatrix: mat4x4f,
    viewMatrix: mat4x4f,
    cameraPosition: vec3f,
    sunPosition: vec3f,
    rayleigh: f32,
    turbidity: f32,
    mieCoefficient: f32,
    up: vec3f,
    mieDirectionalG: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

struct VertexInput {
    @location(0) position: vec3f,
}

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) vWorldPosition: vec3f,
    @location(1) vSunDirection: vec3f,
    @location(2) vSunfade: f32,
    @location(3) vBetaR: vec3f,
    @location(4) vBetaM: vec3f,
    @location(5) vSunE: f32,
}

const e: f32 = 2.71828182845904523536028747135266249775724709369995957;
const pi: f32 = 3.141592653589793238462643383279502884197169;
const lambda: vec3f = vec3f(680.0e-9, 550.0e-9, 450.0e-9);
const totalRayleigh: vec3f = vec3f(5.804542996261093e-6, 1.3562911419845635e-5, 3.0265902468824876e-5);
const v: f32 = 4.0;
const K: vec3f = vec3f(0.686, 0.678, 0.666);
const MieConst: vec3f = vec3f(1.8399918514433978e14, 2.7798023919660528e14, 4.0790479543861094e14);
const cutoffAngle: f32 = 1.6110731556870734;
const steepness: f32 = 1.5;
const EE: f32 = 1000.0;

fn sunIntensity(zenithAngleCos: f32) -> f32 {
    let clamped = clamp(zenithAngleCos, -1.0, 1.0);
    return EE * max(0.0, 1.0 - pow(e, -((cutoffAngle - acos(clamped)) / steepness)));
}

fn totalMie(T: f32) -> vec3f {
    let c = (0.2 * T) * 10.0e-18;
    return 0.434 * c * MieConst;
}

@vertex
fn main(input: VertexInput) -> VertexOutput {
    var output: VertexOutput;
    
    let worldPosition = uniforms.modelMatrix * vec4f(input.position, 1.0);
    output.vWorldPosition = worldPosition.xyz;
    output.position = uniforms.projectionMatrix * uniforms.modelViewMatrix * vec4f(input.position, 1.0);
    output.position.z = output.position.w;
    
    output.vSunDirection = normalize(uniforms.sunPosition);
    output.vSunE = sunIntensity(dot(output.vSunDirection, uniforms.up));
    output.vSunfade = 1.0 - clamp(1.0 - exp(uniforms.sunPosition.y / 450000.0), 0.0, 1.0);
    
    let rayleighCoefficient = uniforms.rayleigh - (1.0 * (1.0 - output.vSunfade));
    output.vBetaR = totalRayleigh * rayleighCoefficient;
    output.vBetaM = totalMie(uniforms.turbidity) * uniforms.mieCoefficient;
    
    return output;
}

`,b={elevation:2,azimuth:180,cameraRotationX:0,cameraRotationY:0},i=a(b),A=async t=>{const o=window.devicePixelRatio||1;t.width=t.clientWidth*o,t.height=t.clientHeight*o;const c=new E,u=await new R().init(),l=C(),e={value:{modelMatrix:new Float32Array(16),modelViewMatrix:new Float32Array(16),projectionMatrix:new Float32Array(16),viewMatrix:new Float32Array(16),cameraPosition:new Float32Array(3),sunPosition:new Float32Array(3),rayleigh:2,turbidity:10,mieCoefficient:.005,up:new Float32Array([0,1,0]),mieDirectionalG:.2}},f={pipeline:{vertex:{code:T},fragment:{code:F},primitive:{topology:"triangle-list"}},vertices:{position:{format:"float32x3",data:l.position}},indices:l.indices,draw:{__type__:"DrawIndexed",firstIndex:0,indexCount:36},bindingResources:{uniforms:e}},r=c.addFolder("Sky");r.add(i,"elevation",0,10,.1),r.add(i,"azimuth",-180,180,.1),r.add(i,"cameraRotationX",-180,180,.1),r.add(i,"cameraRotationY",-180,180,.1),r.open(),g(()=>{const v=(90-i.elevation)/180*Math.PI,m=i.azimuth/180*Math.PI,p=S(1,v,m);a(e.value).sunPosition=new Float32Array(p)}),g(()=>{const v=i.cameraRotationX/180*Math.PI,m=i.cameraRotationY/180*Math.PI,p=45*Math.PI/180,w=t.clientWidth/t.clientHeight,y=n.perspective(p,w,.1,100),h=n.scaling([1e4,1e4,1e4]),s=n.identity();n.rotateX(s,v,s),n.rotateY(s,m,s);const x=n.inverse(s),P=n.multiply(x,h);a(e.value).modelMatrix=h,a(e.value).modelViewMatrix=P,a(e.value).projectionMatrix=y,a(e.value).viewMatrix=x,a(e.value).cameraPosition=new Float32Array([0,0,0])});const M={commandEncoders:[{passEncoders:[{descriptor:{colorAttachments:[{clearValue:[.5,.5,.5,1],loadOp:"clear",view:{texture:{context:{canvasId:t.id}}}}]},renderPassObjects:[f]}]}]};function d(){u.submit(M),requestAnimationFrame(d)}requestAnimationFrame(d)};function C(){const t=[-1,-1,1,1,-1,1,1,1,1,-1,1,1,-1,-1,-1,-1,1,-1,1,1,-1,1,-1,-1,-1,1,-1,-1,1,1,1,1,1,1,1,-1,-1,-1,-1,1,-1,-1,1,-1,1,-1,-1,1,1,-1,-1,1,1,-1,1,1,1,1,-1,1,-1,-1,-1,-1,-1,1,-1,1,1,-1,1,-1],o=[0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11,12,13,14,12,14,15,16,17,18,16,18,19,20,21,22,20,22,23];return{position:new Float32Array(t),indices:new Uint16Array(o)}}function S(t,o,c){const u=Math.sin(o)*t,l=u*Math.sin(c),e=Math.cos(o)*t,f=u*Math.cos(c);return[l,e,f]}const I=document.getElementById("webgpu");A(I);
