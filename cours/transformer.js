import { transform } from "sucrase";
const source = document.querySelector("script[type=\"text/jsx\"]").textContent;
const js = transform(source,{transforms:["jsx"], production:true}).code;
const script=document.createElement("script");
script.textContent=js;
document.body.append(script);
