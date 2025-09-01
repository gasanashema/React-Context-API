import { createContext, useContext, useState } from "react"


type APP_CONTEXT = {
  username : String;
  setUserName: Function
}
const AppContext = createContext<APP_CONTEXT>({username:'',setUserName:()=>{}});

export const Parent = () => {
  const [username,setUserName] = useState('PedroTech')
  return (
    <AppContext.Provider value={{username,setUserName}}>
      {username}
      <Child />
    </AppContext.Provider>
  )
}

export const Child = () => {
  return (
    <GrandChild />
  )
}

export const GrandChild = () => {
  const {setUserName} = useContext(AppContext);
  return (
    <button onClick={setUserName('PedroTechnologies')}>Change Username</button>
  )
}


export default App
