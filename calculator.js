let a = ""
function btn(clicked){
    a += clicked
    console.log(a)
}
function calculation(){
    let answer = eval(a)
    console.log(answer)
}