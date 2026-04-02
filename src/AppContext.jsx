import { createContext,useContext,useState } from 'react'

const USER_CONTEXT = createContext()

const AppContext = (props) => {
  const [user,setUser] = useState(null)   

  const value = {
    user,
    setUser
  }
  return (
    <USER_CONTEXT.Provider value={value}>
      {props.children}
    </USER_CONTEXT.Provider>
     
      
    
  )
}

export default AppContext

//custom hook

export const useUser = () => {
  return useContext(USER_CONTEXT)
}