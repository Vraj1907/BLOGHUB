import { createContext, useContext, useState,useEffect } from "react";
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

 const AppContext = createContext();

 export const AppProvider = ({children})=>{

    const navigate = useNavigate();

    const [token,setToken] = useState(null);
    const [blogs,setBlogs] = useState([])
    const [input,setInput] = useState('');

    //fetch blogs from the database(backend)
    const fetchBlogs = async()=>{
      try {
        const {data} = await axios.get("/api/blog/all");
        data.success ? setBlogs(data.blogs) : toast.error(data.message)
      } catch (error) {
        toast.error(error.message)
      }
    }
//jyare b page load thai e check kre token browser na local storage ma and  if it is available
//ene axios na header ma add kre etle every api call pr it is chechked
    useEffect(() => {
     
      fetchBlogs();
      const token = localStorage.getItem('token');
      if(token){
        setToken(token)
        axios.defaults.headers.common['Authorization']= `${token}`;
      }
    
    }, [])
    
     const value ={
      axios,navigate, token,setToken,blogs,setBlogs,input,setInput
     }
    return(
        <AppContext.Provider value={value}>
          {children}
        </AppContext.Provider> 
    )
}

export const useAppContext = ()=>{
  return  useContext(AppContext)
}    