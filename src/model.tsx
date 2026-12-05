import {amount,choices,metric,markdown,number} from "./types";
import type {Model} from "./types";
const land:Record<string,number>={"Square yard (Gaj)":1,"Gunta (Telangana/AP)":121,"Acre":4840,"Square foot":1/9,"Square meter":1/.83612736,"Cent":48.4,"Hectare":10000/.83612736};
const gold:Record<string,number>={"Gram":1,"Tola":11.6638,"Sovereign / Pavan":8,"Troy ounce":31.1035};
const INR=(n:number)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(n);
export const model:Model={initial:{mode:"Land",value:"1",landUnit:"Acre",bigha:"3025",rate:"0",rateUnit:"Square yard (Gaj)",goldUnit:"Tola",metal:"Gold",purity:"22K (916)",goldRate:"0",making:"0",gst:"true"},
 fields:[{key:"mode",label:"Mode",kind:"select",options:choices(["Land","Bullion"])},{key:"value",label:"Quantity",kind:"number"},{key:"landUnit",label:"Land input unit",kind:"select",options:choices([...Object.keys(land),"Bigha (custom)"])},{key:"bigha",label:"Local square yards per bigha",kind:"number"},{key:"rate",label:"Plot rate (INR per unit)",kind:"number"},{key:"rateUnit",label:"Plot rate unit",kind:"select",options:choices(["Square yard (Gaj)","Acre"])},
 {key:"goldUnit",label:"Bullion input unit",kind:"select",options:choices(Object.keys(gold))},{key:"metal",label:"Metal",kind:"select",options:choices(["Gold","Silver"])},{key:"purity",label:"Gold purity",kind:"select",options:choices(["24K (999)","22K (916)","18K (750)"])},{key:"goldRate",label:"Rate per 10 g of fine metal (INR)",kind:"number"},{key:"making",label:"Making charge (%)",kind:"number"},{key:"gst",label:"Include illustrative 3% GST",kind:"check"}],
 run(v){
  const value=amount(v.value),headers=["Unit","Equivalent"];
  if(v.mode==="Land"){
   const scale:Record<string,number>={...land,"Bigha (custom)":amount(v.bigha,.001,1e7)},sq=value*scale[v.landUnit],price=sq/scale[v.rateUnit]*amount(v.rate);
   const rows=Object.entries(scale).map(([key,factor])=>[key,number(sq/factor,8)]);
   return{metrics:[metric("Square yards",number(sq)),metric("Estimated plot value",INR(price))],table:{headers,rows},text:markdown(rows,headers)+"\n\nEstimated value: "+INR(price),caption:"Bigha varies by region. Supply the conversion from the applicable land record."};
  }
  const grams=value*gold[v.goldUnit],purity=v.metal==="Silver"?1:({"24K (999)":.999,"22K (916)":.916,"18K (750)":.75}[v.purity]??.999);
  const metal=grams*purity/10*amount(v.goldRate),making=metal*amount(v.making,0,100)/100,tax=v.gst==="true"?(metal+making)*.03:0;
  const rows=Object.entries(gold).map(([key,scale])=>[key,number(grams/scale,8)]);
  return{metrics:[metric("Fine metal (g)",number(grams*purity)),metric("Metal value",INR(metal)),metric("Making + tax",INR(making+tax)),metric("Illustrative total",INR(metal+making+tax))],table:{headers,rows},text:markdown(rows,headers)+"\n\nIllustrative total: "+INR(metal+making+tax),caption:"Valuation uses the entered rate and selected assumptions. Silver is modeled as fine silver."};
 }
};
