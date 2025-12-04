function fun1(id){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("The id is: ",id);
            resolve("Visalakshi");
        },2000);
    })
}
function fun2(name){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("The name is: ",name);
            resolve();
        },4000)
    })
}
function fun3(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("The data is saved successfully");
            resolve();
        },6000)
    })
}
const Fun=async()=>{
    const result=await fun1("113");
    const result1=await fun2(result);
    const result2=await fun3();
}
Fun()