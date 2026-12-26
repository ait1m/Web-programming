/** File : validator.js **/

function checkName() {            
            let name = document.getElementById("Name").value;
            let Nameerr = document.getElementById("Name-err");
            
            // .trim คือการตัดช่องว่าง
            if (name.trim().length < 3 || name.trim().length > 100) {
                Nameerr.textContent = "ต้องมีอย่างน้อย 3-100 ตัวอักษร";
            } else {
                Nameerr.textContent = null;
            }
}

function checksku() {            
            let sku = document.getElementById("sku").value;
            let skuerr = document.getElementById("sku-err");
            const skuRegex = /^[A-Za-z0-9-]$/;
            
            // .trim คือการตัดช่องว่าง
            if (!skuRegex.test(sku)) {
                skuerr.textContent = "ใช้ตัวอักษรภาษาอังกฤษ ตัวเลข ขีดกลาง (-)";
            }else if (sku.trim().length < 4 || sku.trim().length > 20) {
                skuerr.textContent = "ต้องมีอย่างน้อย 4-20 ตัวอักษร";
            }else {
                skuerr.textContent = null;
            }
}

function checkbrand() {            
            let brand = document.getElementById("brand").value;
            let berr = document.getElementById("brand-err");
            
            // .trim คือการตัดช่องว่าง
            if (brand.trim().length < 2) {
                berr.textContent = "ต้องมีอย่างน้อย 2 ตัวอักษร";
            } else {
                berr.textContent = null;
            }
}

function checktype() {            
    let type = document.getElementById("type").value;
    let terr = document.getElementById("type-err");
    
    // .trim คือการตัดช่องว่าง
    if (type == "00") {
        terr.textContent = "กรุณาเลือกหมวดหมู่";
    } else {
        terr.textContent = null;
    }
}

function checkcpu() {            
            let cpu = document.getElementById("cpu").value;
            let cpuerr = document.getElementById("cpu-err");
            
            // .trim คือการตัดช่องว่าง
            if (cpu.trim().length < 4) {
                cpuerr.textContent = "ชื่อ CPU ที่ถูกต้อง ต้องมีอย่างน้อย 4 ตัวอักษร";
            } else {
                cpuerr.textContent = null;
            }
}

function checkram() {            
            let ram = document.getElementById("ram").value;
            let ramerr = document.getElementById("ram-err");
            
            // .trim คือการตัดช่องว่าง
            if (ram < 4 || ram > 1024) {
                ramerr.textContent = "กรอกเป็นจำนวนเต็มระหว่าง 4 ถึง 1024 GB";
            } else {
                ramerr.textContent = null;
            }
}

function checkstorage() {            
            let storage = document.getElementById("storage").value;
            let storageerr = document.getElementById("storage-err");
            
            // .trim คือการตัดช่องว่าง
            if (storage < 128 || storage > 16384) {
                storageerr.textContent = "กรอกเป็นจำนวนเต็มระหว่าง 128 ถึง 16384 GB";
            } else {
                storageerr.textContent = null;
            }
}

function checkgpu() {            
            let gpu = document.getElementById("gpu").value;
            let gpuerr = document.getElementById("gpu-err");
            
            // .trim คือการตัดช่องว่าง
            if (gpu.trim().length < 3 || gpu.trim().length > 50) {
                gpuerr.textContent = "ชื่อการ์ดจอที่ถูกต้อง ต้องมีอย่างน้อย 3-50 ตัวอักษร";
            } else {
                gpuerr.textContent = null;
            }
}

function checkprice() {            
            let price = document.getElementById("price").value;
            let priceerr = document.getElementById("price-err");
            let priceRegex = /^\d+(\.\d{1,2})?$/;
            
            // .trim คือการตัดช่องว่าง
            if (!priceRegex.test(price)) {
                priceerr.textContent = "ต้องมีทศนิยมไม่เกิน 2 ตำแหน่ง";
            } else {
                priceerr.textContent = null;
            }
}

function checkitem() {            
            let item = document.getElementById("item").value;
            let itemerr = document.getElementById("item-err");
            
            // .trim คือการตัดช่องว่าง
            if (item < 0 || item > 1000) {
                itemerr.textContent = "จำนวนเต็มระหว่าง 0 ถึง 1,000";
            } else {
                itemerr.textContent = null;
            }
}

function checkspec() {            
            let spec = document.getElementById("spec").value;
            let specerr = document.getElementById("spec-err");
            
            // .trim คือการตัดช่องว่าง
            if (spec.trim().length < 20 || spec.trim().length > 500) {
                specerr.textContent = "ต้องมีอย่างน้อย 20-500 ตัวอักษร";
            } else {
                specerr.textContent = null;
            }
}