
import {createContext,useContext,useRef,useState} from 'react'

function useRenderCount () {
    const count = useRef(0)
    count.current+=1
    return count.current
}

/* ---------- Part 1: state kept too high ---------- */
const customers =Array.from({length:500},(_,i)=>(`customer ${i+1}`))

function Customertable (){
    const renders=useRenderCount()
    return(
        <div>
            <p>customer table renders:{renders}</p>
           <ul> {customers.slice(0, 20).map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
    )
}

function Part1(){
    const [query,setQuery]=useState('')
    return(
        <section>
            <p>state too high</p>
            <input
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
            placeholder='enter query'/>
            <Customertable/>

        </section>
    )

}
    const AppContext=createContext(null)

    function AppProvider({children}){
        const [theme,setTheme]=useState('light')
        const [notifications,setNotifications]=useState(null)
        return (
            <AppContext.Provider value={{theme,setTheme,notifications,setNotifications}}>
                {children}
            </AppContext.Provider>
        )

    }
function ThemeToggle(){
    const {theme,setTheme}=useContext(AppContext)
    const renders=useRenderCount()
    return(<button onClick={()=>setTheme(theme==='light'?'dark':'light')}>
            theme:{theme}   renders:{renders}
    </button>)
}

function NottificationBadge(){
    const {notifications,setNotifications}=useContext(AppContext)

    const renders=useRenderCount()
    return(<button onClick={()=>setNotifications(notifications+1)}>
        notifications:{notifications}  renders:{renders}

    </button>)
}


function Part2(){
    return(
        <section>

        
        <h3>
            bigContext
        </h3>
        <AppProvider>
            <ThemeToggle/>

<NottificationBadge/>
            
        </AppProvider>
        </section>
    )
}
export default function RerenderLab() {
  return (
    <>
      <Part1 />
      <Part2 />
    </>
  );
}