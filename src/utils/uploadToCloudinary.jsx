const cloud_name="dnltra0rc"
const upload_preset="Depayan-Social"

export const uploadToCloudinary=async(file,fileType)=>{
    if(file&&fileType){
        const data=new FormData()
        data.append("file",file)
        data.append("upload_preset",upload_preset)
        data.append("cloud_name",cloud_name)

        const response=await fetch(`https://api.cloudinary.com/v1_1/${cloud_name}/${fileType}/upload`,{
            method:"POST",
            body:data
        })

        const json=await response.json()
        return json.url
    }else{
        throw new Error("File and fileType are required")
    }
}