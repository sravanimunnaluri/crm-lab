
import {createContext,useContext,useRef,useState,useMemo} from 'react'

function useRenderCount () {
    const count = useRef(0)
    count.current+=1
    return count.current
}

/* ---------- Part 1: state kept too high ---------- */
const customers =Array.from({length:500},(_,i)=>(`customer ${i+1}`))


function SearchBox(){
    const [query,setQuery]=useState('')
    return(
        <input
        value={query}
        onChange={(e)=>setQuery(e.target.value)}/>

    )
}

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
    //const [query,setQuery]=useState('')
    return(
        <section>
            <p>state COLOCATED</p>
            {/* <input
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
            placeholder='enter query'/> */}
            <SearchBox/>
            <Customertable/>

        </section>
    )

}
    // const AppContext=createContext(null)

    // function AppProvider({children}){
    //     const [theme,setTheme]=useState('light')
    //     const [notifications,setNotifications]=useState(null)
    //     return (
    //         <AppContext.Provider value={{theme,setTheme,notifications,setNotifications}}>
    //             {children}
    //         </AppContext.Provider>
    //     )

    // }

    const ThemeCtx = createContext(null);
const NotifCtx = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

function NotifProvider({ children }) {
  const [notifications, setNotifications] = useState(0);
  const value = useMemo(
    () => ({ notifications, setNotifications }),
    [notifications]
  );
  return <NotifCtx.Provider value={value}>{children}</NotifCtx.Provider>;
}
function ThemeToggle(){
    const {theme,setTheme}=useContext(ThemeCtx)
    const renders=useRenderCount()
    return(<button onClick={()=>setTheme(theme==='light'?'dark':'light')}>
            theme:{theme}   renders:{renders}
    </button>)
}

function NotificationBadge(){
    const {notifications,setNotifications}=useContext(NotifCtx)

    const renders=useRenderCount()
    return(<button onClick={()=>setNotifications(notifications+1)}>
        notifications:{notifications}  renders:{renders}

    </button>)
}


// function Part2(){
//     return(
//         <section>

        
//         <h3>
//             bigContext
//         </h3>
//         <AppProvider>
//             <ThemeToggle/>

// <NottificationBadge/>
            
//         </AppProvider>
//         </section>
//     )
// }
function Part2() {
  return (
    <section>
      <h3>Part 2: split contexts</h3>
      <ThemeProvider>
        <NotifProvider>
          <ThemeToggle />
          <NotificationBadge />
        </NotifProvider>
      </ThemeProvider>
    </section>
  );
}
export default function RerenderLab() {
  return (
    <>
      <Part1 />
      <Part2 />
    </>
  );
}