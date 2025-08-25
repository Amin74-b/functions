//Array fnctions
 function Max(arr){
    let Max=arr[0];
    for(let i=1; i<arr.length ; i++){
        if(arr[i]>Max){
            Max=arr[i];
        }
    }
    return Max;
}

function Min(arr){
    let Min=arr[0];
    for(let i=1; i<arr.length;i++){
        if(arr[i]<Min){
            Min=arr[i];
        }
    }
    return Min;
    }

function Sum(arr){
    let Sum=0;
    for(var i=0; i<arr.length; i++){
        sum+=arr[i];
    }
    return sum;
}

function filter(arr){
    let result=[];
    for( var i=0; i<arr.length;i++){
        if(arr[i]%2 === 0){
            result.push(arr[i]);
        }
    }
    return result;
}
//Math
function factorial(n) {
  if (n < 0) return undefined;
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

function prime(n){
    if (n<2) return false ;
    for (let i=2; i<=n-1;i++) {
        if (n%i===0){ 
            return false;
        }
    }
    return true;
}

 function fibona (n){
     if (n === 2 || n === 1) {
    return 1;
  }
  return fabon(n - 1) + fabon(n - 2);
}


//String

function str(string) {
  return string.length;
}
function captial(string) {
  var arr = string.split("");
  for (let i in arr) {
    if (arr.length() != i && arr[i] === " ") {
      arr[i + 1].toUpperCase();
    }
  }
  return arr.toString();
}

function restr(str) {
  let arr = str.split("");
  let arr2 = arr.reverse();
  return arr2.toString();
}

