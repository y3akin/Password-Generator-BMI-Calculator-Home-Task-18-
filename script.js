// Random Password Generator
let pass_length = document.getElementById("pass_length");
let gen_pass = document.getElementById("password");
let generate = document.getElementById("generate");

generate.addEventListener("click", () => {
   let chac_yea =
      "ABCDEFGHIJKLMNOPQRSTUVWXUZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&)(}{]{";
   let passwordlength = pass_length.value;
   let password = "";

   if (passwordlength == "") {
    
   } else if (passwordlength < 6) {
      alert("Password length must be at least 6 characters!");
   } else if (passwordlength > 30) {
      alert("Password length too long!");
   } else {
      for (let i = 0; i < passwordlength; i++) {
         let rendomindex = Math.floor(Math.random() * chac_yea.length);
         password += chac_yea[rendomindex];
      }
   }

   gen_pass.value = password;
});



// BMI Calculator

let weight = document.getElementById("weight")
let height = document.getElementById("height")
let res_bmi = document.getElementById("Calculate")
let resl_box = document.getElementsByClassName("resl_box")
let result = document.getElementById("result_value")
let comment = document.getElementById("comment")

let bef_resl = document.querySelector(".bef_resl");
let aft_resl = document.querySelector(".aft_resl");

res_bmi.addEventListener("click", () => {
  let w = parseFloat(weight.value);
  let h = parseFloat(height.value);


  if (weight.value === "" || height.value === "" || w <= 0 || h <= 0) {
    comment.textContent = "Please enter valid weight and height!";
    comment.style.textAlign ="center"
    comment.style.fontSize ="13px"
    comment.style.color = "#d90707ff"
    result.textContent = "0";
    aft_resl.style.display = "flex";
    bef_resl.style.display = "none";
  } else {
    let bmi = w / ((h / 100) ** 2);
    bmi = Math.round(bmi * 10) / 10; 
    result.textContent = bmi;

    let comment_text = "";
    if (bmi < 18.5) {
      comment_text = "Underweight";
      comment.style.color = "#4E4F78";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      comment_text = "Normal weight";
      comment.style.color = "#0ED100";
    } else if (bmi >= 25 && bmi <= 29.9) {
      comment_text = "Overweight";
      comment.style.color = "#e85505ff"
    } else {
      comment_text = "Obesity";
      comment.style.color = "#e80505ff"
    }

    comment.textContent = comment_text;

    // show result
    bef_resl.style.display = "none";
    aft_resl.style.display = "flex";
  }
});