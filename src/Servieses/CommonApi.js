import axios from "axios";

const CommonApi=async(reqMethod,requrl,reqdata)=>{
    const confiq={
        method:reqMethod,
        url:requrl,
        data:reqdata
    }
    return await axios(confiq).then((res)=>{
        return res
    }).catch((err)=>{
        return err
    })
}
export default CommonApi