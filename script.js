const routes={

"Pejabat":"🚶 Dari Pintu Utama → Belok kiri → Pejabat.",

"Bilik Guru":"🚶 Dari Pejabat → Terus 30 meter → Bilik Guru.",

"Perpustakaan":"🚶 Dari Pintu Utama → Belok kanan → Perpustakaan.",

"Makmal Komputer":"🚶 Dari Perpustakaan → Tingkat 1 → Makmal Komputer.",

"Kantin":"🚶 Dari Pintu Utama → Jalan terus → Kantin.",

"Surau":"🚶 Dari Kantin → Sebelah kanan → Surau.",

"Dewan":"🚶 Dari Pintu Utama → Terus → Dewan.",

"Padang":"🚶 Dari Dewan → Keluar pintu belakang → Padang.",

"Tandas":"🚶 Tandas berhampiran Kantin dan Dewan."

};

function showRoute(){

let destination=document.getElementById("destination").value;

let info=document.getElementById("routeInfo");

if(destination===""){

info.innerHTML="Sila pilih destinasi.";

return;

}

info.innerHTML="<h3>"+destination+"</h3><br>"+routes[destination];

}

function searchLocation(){

let input=document.getElementById("search").value.toLowerCase();

let select=document.getElementById("destination");

for(let i=0;i<select.options.length;i++){

let txt=select.options[i].text.toLowerCase();

select.options[i].style.display=txt.includes(input)?"":"none";

}

}
