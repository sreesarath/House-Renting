import baseUrl from "./BaseUrl";
import CommonApi from "./CommonApi";


export const getAllHouse=async()=>{
 return   await CommonApi("GET",`${baseUrl}/House`)

}
export const AddHouseApi=async(data)=>{
 return   await CommonApi("POST",`${baseUrl}/House`,data)
 
}
export const UpdateHouseApi=async(id,data)=>{
    return await CommonApi("PUT",`${baseUrl}/House/${id}`,data)
}
export const DeleteHouseApi=async(id)=>{
  return await CommonApi("DELETE",`${baseUrl}/House/${id}`)
}
export const getSingleHouse = async(id)=>{
  return await CommonApi("GET",`${baseUrl}/House/${id}`)
}