// Refer to Task 2 in your Instructions to complete this task


function fizzbuzz(){

  for (let i=1; i <= 105; i++){
    let name = ((i % 3 ? "":"Fizz") + 
        (i % 5 ? "":"Buzz") + 
        (i % 7 ? "":"Woof")  || i);
  
    console.log(name);
  }
}

fizzbuzz()