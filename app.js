// let cities = ['Islamabad','karachi','Lahore' , 'Multan','Swat', 'Skardu','kashmir','Jhelum','Peshawar','Sukkar'];
// let check = prompt('Enter your city name');
// let match = false;

// for(let i= 0; i<cities.length;i++){
//     if(check === cities [i]){
//         found=true;
//         swal ({
//             title:'Congrulations 🎉',
//             text : 'your City is one of the cleanest city',
//             icon :'success'
//         })
//         break
//     }
       
//     if(!match){
//         swal({
//             title:'Sorry😓',
//             text: 'Your city is not on the list',
//             icon: 'error'
//         })
//     }
// }

let name =['Zainab','Rabia','Ayesha','Amna','Sana','Sara','Tahira'];
let check =prompt('Enter The Correct Student Name');
let match =false;

for ( let i=3;i<name.length;i++){
    if(check === name [i]){
        found=true;
        swal ({
            title:'Congrulations 🎉',
            text : 'you guess the correct name',
            icon :'success'
        })
        break
    }
if(!match){
        swal({
            title:'Sorry😓',
            text: 'Your name is not on the list',
            icon: 'error'
        })
    }

}