import {BrowserRouter, Routes, Route, Link} from "react-router-dom"
import Inicio from "../../pages/inicio/Inicio"
import Sobre from "../../pages/sobre/Sobre"
import Contato from "../../pages/contato/Contato"
import S from './header.module.scss'



const Header =()=> {
    return(
        <header className="{S.header}">
        <BrowserRouter>
            <nav>
                <ul>
                <li ><Link className="link" to="/">Inicio</Link></li>
                <li ><Link className="link" to="/sobre">Sobre</Link></li>
                <li ><Link className="link" to="/contato">Contato</Link></li>
                </ul>
             </nav>


             <Routes>
                <Route path="/" element ={<Contato/>}/>
                <Route path="/Sobre" element ={<Sobre/>}/>
                <Route path="/Contato" element= {<Contato/>}/>              

             </Routes>
        </BrowserRouter>
        </header>
    )
}