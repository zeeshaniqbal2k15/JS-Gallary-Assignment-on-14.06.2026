var imageArray = [
    "https://cdn.pixabay.com/photo/2026/02/12/05/21/jupilu-classic-10119091__340.jpg",
    "https://cdn.pixabay.com/photo/2021/01/06/21/50/couple-5895730__340.jpg",
    "https://cdn.pixabay.com/photo/2021/08/28/11/13/walking-6580711__340.jpg",
    "https://cdn.pixabay.com/photo/2025/01/21/14/59/woman-9349699__340.jpg",
    "https://cdn.pixabay.com/photo/2025/07/27/03/37/travel-9737850__340.jpg",
    "https://cdn.pixabay.com/photo/2020/11/17/02/16/dog-5751151__340.jpg",
    "https://cdn.pixabay.com/photo/2020/09/10/15/23/sunset-5560658__340.jpg",
    "https://cdn.pixabay.com/photo/2020/11/12/21/26/fishing-boat-5736839__340.jpg"
]

var image = document.getElementById("galleryImage")
var nextButton = document.getElementById("nextBtn")
var preBtn = document.getElementById("preBtn")
var i=0; //starting

function NextBtn(){
    i=i+1
    console.log(image.src)
    image.src=imageArray[i]
    //last image show
    if(i==imageArray.length-1){
        nextButton.style.display="none"
        // nextButton.disabled=true
        // i=0
    }
    preBtn.style.display="inline"
}

function PreviousBtn(){
    i=i-1
    image.src=imageArray[i]
    // nextButton.disabled=false
     nextButton.style.display="inline"
    if(i==0){
        preBtn.style.display="none"

    }


}