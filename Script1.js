{
function car(brand,color,modal,year,des){
this.brand=brand;
this.color=color;
this.modal=modal;
this.year=year;
this.des=function(){
    return this.brand + " " + modal;

}
}
let car1=new car("toyto","red","fortunor",2023);
console.log(car1);
console.log(car2.des());

}
    
