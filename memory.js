//primitive(immutable) / vs non primitive (mutable)

//let num=5;//
//let num1=num;//

//console.log(num)
//console.log(num1);
//num1=10;
///console.log(num)
//console.log(num1);//


//let obj={//
//    id:20,//
   // name:"rohit"//

//}//
//let obj2=obj;//
//console.log(obj,obj2);//
//obj2.id=40;//
//console.log(obj,obj2);//


const obj={
   id:20,
    name:"rohan"
   }

const obj2=obj;
console.log(obj);
console.log(obj2);
obj2.name="mohan";
console.log(obj);
console.log(obj2);

let a=5;a=10;

console.log(a);
const b=5;
b=10;

console.log(b);