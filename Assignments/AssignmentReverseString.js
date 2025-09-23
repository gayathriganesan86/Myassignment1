function reverseCompanyName(companyName){
    let chars= companyName.split("");
    let reversed = "";
    for(let i = chars.length-1; i>=0; i--){
        reversed += chars[i];
    }
    return reversed;
        }
let companyName = "Testleaf";
console.log(reverseCompanyName(companyName));

let companyName1 = "Wipro";
console.log(reverseCompanyName(companyName1));