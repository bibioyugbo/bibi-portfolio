import Footer from "./Footer.tsx";
import {motion} from "framer-motion";
import React, {ReactNode, useState} from "react";
import NavBar from "./NavBar.tsx";

interface WorksPageLayoutProps{
    children: ReactNode
    onClick : ()=>void
}


export default function WorksPageLayout({...props}:WorksPageLayoutProps){
    const [lightMode, setLightMode ] = useState(false)


    const toggleTheme = () => {
        setLightMode(prev => !prev);
    };
    const lightTheme = "bg-white text-black"


    return(
        <motion.div
            initial={{ scale: 0.96, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "50% 0%" }}
        >

            <div className={`rounded-md  p-4 ${lightMode? lightTheme: "bg-black text-white border-white border-2 "}  flex flex-col w-full    text-2xl font-mono`}>
                <NavBar lightMode={lightMode} setLightMode={()=>toggleTheme()}/>
                {React.cloneElement(props.children as React.ReactElement, { lightMode })}
                {/*{props.children}*/}
                <Footer onClick={()=>props.onClick()} lightMode={lightMode}/>
            </div>

        </motion.div>
    )
}