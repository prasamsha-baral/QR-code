

import inquirer from "inquirer";
import { type } from "os";
import qr from "qr-image"
import fs from "fs"


inquirer
  .prompt([{
    type:'input',
    name:'name',
    message:"What is your name ?"
  },{
    type:'input',
    name:'phone',
    message:"What's your phone number?",
    validate: function (input) {
        if (/^\d+$/.test(input)) {
          return true; // valid
        }
        return "Please enter numbers only";
      }
  }
  ])
  .then((answers) => {
    const qr_svg=qr.image(answers.name +":"+answers.phone, {type:'svg'});
    qr_svg.pipe(fs.createWriteStream(answers.phone+".svg"));
    fs.writeFile("num.txt",
      answers.name+":"+answers.phone,(err)=>{
        if(err)throw err 
    })
    

    
    // Use user feedback for... whatever!!
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });

