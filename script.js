const images=[
    "https://www.presidency.eg/media/93693/%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1-%D8%B9%D8%B1%D8%A8%D9%8A-jpg.jpg",
    "https://mybayutcdn.bayut.com/mybayut/wp-content/uploads/%D8%AF%D9%84%D9%8A%D9%84-%D8%A7%D9%84%D8%B3%D9%81%D8%B1-%D9%85%D9%86-%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A5%D9%84%D9%89-%D9%85%D8%B5%D8%B1-_-Body-1-20-9-22_ar-1024x640.jpg",
    "https://safaryti.com/blogs/1723545060OvfDyblF2R",
    "https://al-rahhala.com/wp-content/uploads/2025/01/methode_times_prod_web_bin_0636c382-ffa0-4979-941c-7bddb13cb190.jpg",
    "https://cdn.al-ain.com/lg/images/2022/10/12/143-121610-types-tourism-egypt-6.jpeg",
    "https://maqall.net/wp-content/uploads/2020/09/%D8%AA%D8%B9%D8%B1%D9%8A%D9%81-%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9-%D8%A7%D9%84%D8%AB%D9%82%D8%A7%D9%81%D9%8A%D8%A9.jpg",
    "https://modo3.com/thumbs/fit630x300/93/1350750718/%D8%AA%D8%B9%D8%B1%D9%8A%D9%81_%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9.jpg",
    "https://travelerlibrary.com/wp-content/uploads/The-International-Garden-or-the-International-Garden-in-Egypt.jpg",
    "https://m7et.com/wp-content/uploads/2021/01/%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9-%D9%81%D9%8A-%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-780x470.jpg",
    "https://cdn2.wingie.com/uploads/f_webp,s_500x300,q_60,fit_cover/shutterstock_1519243514_ead2797924.jpg",
    "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhy9obQPAJy6_I4Gy3hXvIvAVoilJZdbb_cTvFBiaX9j9P0b96H4hD1hngKn3-9Kcfr3qtVmf4OATsVy1-wN5QeHdhTnl6CZlaoErygg0qqZ9r3OTuJT9Pq1wpkfTAnrJgxmRrsLeXFxlecmraYojPHNqDF9iX8ITKeg0_aaV2g1-7C3cDaLxFaUE_8Oss/s1200-rw/image%20-%202024-12-24T211102.343.webp",
    "https://pbs.twimg.com/media/EhGbBWSWsAYNaeO?format=jpg&name=large",
    "https://almatar.com/blog/wp-content/uploads/2022/07/%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1.jpg",
    "https://alanantravel.com/wp-content/uploads/2023/10/pyramid-complex-aswan-city-by-nile-aerial-view-egypt-scaled.jpg.webp"
]
let i= 0;
const slide=document.getElementById("slide");
slide.src=images[i];
setInterval(() =>{
i++;
if(i>=images.length){

    i=0;
}
slide.src=images[i];

},3000);