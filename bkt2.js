let price = [100,200,300,400];
let count = 0;

for(let i = 1; i< price.length; i+=2){
    count++;
    console.log(`${count+1}. ${price[i]}`)
}