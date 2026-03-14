import { Link } from "react-router-dom";
import S from "./header.module.scss"
/*import Logo from "../../assets"*/

export default function Header() {
    return(
        <header>
            <div className={S.boxLogo}>
                <img src={Logo} alt="Logo do site formato coracao verde"/>
                <Link to="/">Médicos e Dentistas</Link>
            </div>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/voluntario">Seja Voluntário</Link>
            </nav>
        </header>
    );

}