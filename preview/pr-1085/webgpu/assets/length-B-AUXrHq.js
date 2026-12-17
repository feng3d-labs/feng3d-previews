import{F as n}from"./WebGPU-rg1qCeYy.js";function l(e){const t=new n;return t.toGLSL=()=>`length(${e.toGLSL()})`,t.toWGSL=()=>`length(${e.toWGSL()})`,t.dependencies=[e],t}export{l};
