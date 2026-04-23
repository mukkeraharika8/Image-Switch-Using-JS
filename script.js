const fetchAPI = async() => {
    let imageURl = null;
    try{
        let res = await fetch("https://dog.ceo/api/breeds/image/random")
        let data = await res.json()
        imageURl = data.message
    }
    catch(err){
        console.log(err);
    }
    let image=document.getElementById("image")
    image.src=imageURl
}
fetchAPI()