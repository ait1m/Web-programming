/** File : validator.js **/

function checkFirstName() {            
            let fname = document.getElementById("FirstName").value;
            let FNameerr = document.getElementById("FirstName-err");
            
            // .trim คือการตัดช่องว่าง
            if (fname.trim().length < 3) {
                FNameerr.textContent = "ชื่อ ต้องมีอย่างน้อย 3 ตัวอักษร";
            } else {
                FNameerr.textContent = null;
            }
}

function checkLastName() {            
            let fname = document.getElementById("LastName").value;
            let LNameerr = document.getElementById("LastName-err");
            
            // .trim คือการตัดช่องว่าง
            if (fname.trim().length < 2) {
                LNameerr.textContent = "นามสกุล ต้องมีอย่างน้อย 2 ตัวอักษร";
            } else {
                LNameerr.textContent = null;
            }
}

function checkAddress() {            
            let fname = document.getElementById("Address").value;
            let Aerr = document.getElementById("Address-err");
            
            // .trim คือการตัดช่องว่าง
            if (fname.trim().length < 2) {
                Aerr.textContent = "ที่อยู่ ต้องมีอย่างน้อย 10 ตัวอักษร";
            } else {
                Aerr.textContent = null;
            }
}

function checkProvince() {  
    let province = document.getElementById("Province").value; 
    let provinceerr = document.getElementById("Province-err");

    if (province == "00" ) {
        provinceerr.textContent = "กรุณาเลือกจังหวัด"
    } else {
        provinceerr.textContent = null;
    }

} 