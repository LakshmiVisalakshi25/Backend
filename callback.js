function fun1(id,fun2){
    console.log("The id is: ",id);
    fun2("Visalakshi");
}
function fun2(name){
    console.log("The name is: ",name);
    fun3();
}
function fun3(){
    console.log("The user details are saved successfully");
}
fun1("113",function(name){
    fun2(name);
    
})