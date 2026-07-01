let images=[
"https://images.pexels.com/photos/33130154/pexels-photo-33130154.jpeg",
"https://images.pexels.com/photos/37927540/pexels-photo-37927540.jpeg",
"https://images.pexels.com/photos/33401267/pexels-photo-33401267.jpeg",
"https://images.pexels.com/photos/38055033/pexels-photo-38055033.jpeg",
"https://images.pexels.com/photos/38055033/pexels-photo-38055033.jpeg",
"https://images.pexels.com/photos/38055033/pexels-photo-38055033.jpeg",
];



let backButton=document.querySelector('.b1');

let nextButton=document.querySelector('.b2');


let imageSlide=document.querySelector('.slide')
let currentIndex=0;




nextButton.addEventListener("click",function (){
    currentIndex++;
    images[currentIndex];

    if(currentIndex>=images.length){
currentIndex=0;
    }
    

imageSlide.src=images[currentIndex];
});


backButton.addEventListener('click',function() {
    currentIndex--;
    images[currentIndex];

    if(currentIndex<0){
        currentIndex=images.length-1;
    }

    imageSlide.scr=images[currentIndex];


});

















