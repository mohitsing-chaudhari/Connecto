const handleFileUpload = async(event) =>{
    const file = event.target.files[0];

    if(!file) return;

    const data = new FormData()
    data.append("file",file);
    data.append("upload_preset","connecto");
    data.append("cloud_name","duuffbrzp");

    const res = await fetch("https://api.cloudinary.com/v1_1/duuffbrzp/image/upload",{
        method:"POST",
        body: data
    });

    const imageurl = await res.json()
    return imageurl.url;
}

export default handleFileUpload