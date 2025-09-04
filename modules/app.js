// const http = require('http');

// //text format
// const server = http.createServer((req,res) => {
   
//         res.writeHead(200,{'content-type' : 'text/plain'});
//         res.write('Hello  Node Js')
   
//     res.end();
//     })
//   //json format
//      const server2 = http.createServer((req,res) => {
//         const data ={name: 'Arockia'}
   
//         res.writeHead(200,{'content-type' : 'application/json'});
//         res.write(JSON.stringify(data));
   
//     res.end();
//     })
    //
    
  
// server.listen(4000,() => {
//     console.log("server1 running at http://localhost:4000");
// })
// server2.listen(4001,() => {
//     console.log("server2 running at http://localhost:4001");
// })



const {URL}=require('url');
const myurl =new URL ("https://www.amazon.com/Casio-MDV106-1AV-Analog-Watch-Black/dp/B009KYJAJY/?_encoding=UTF8&pd_rd_w=hOIm9&content-id=amzn1.sym.4bba068a-9322-4692-abd5-0bbe652907a9&pf_rd_p=4bba068a-9322-4692-abd5-0bbe652907a9&pf_rd_r=J3ZMF3PH3E7SF2DSEWAM&pd_rd_wg=myNt0&pd_rd_r=29b943a5-b9ad-41da-832b-5f39215b7420&ref_=pd_hp_d_btf_nta-top-picks&th=1")
console.log(myurl.protocol)
console.log(myurl.host)
console.log(myurl.pathname)
// console.log(myurl.searchParams.get('&th'))


//buffer - works with binary dataa
const buf1=Buffer.from("Hello nodejs");
const data = buf1.toString();
const data1 =buf1.toJSON();
console