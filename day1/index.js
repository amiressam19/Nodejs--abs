const [, , action , ...numbers] = process.argv

function add(numbers){
    return numbers.reduce((acc,cur) => +acc + +cur)
}

function sub(numbers){
    return numbers.reduce((acc,cur) => +acc - +cur)
}

function multi(numbers){
    return numbers.reduce((acc,cur) => +acc * +cur)
}

function divide(numbers){
   if(+numbers[1] === 0){
    return "second number can not be zero"
   } else{
            return numbers.reduce((acc,cur) => +acc / +cur)
            
   }
}

switch (action) {
    case "add":
           console.log(add(numbers));
            
        break;
    case "sub":
        console.log(sub(numbers));
        break;
     case "multi":
        console.log(multi(numbers)); ;
        break;
    case "divide":
        console.log(divide(numbers));
        break;

    default:
        break;
}
