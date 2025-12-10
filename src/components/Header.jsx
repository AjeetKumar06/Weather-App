import logoImage from "../assets/logo.png";
import Search from "./UI/Search";

export default function Header({ onSearchChange }) {
   return (
      <header className="header flex items-center">
         <div className="flex items-center gap-3">
            <img src={logoImage} alt="Logo" />
            <div className="logoText">Weather App</div>
         </div>
         <Search onSearchChange={onSearchChange} />
      </header>
   );
}
