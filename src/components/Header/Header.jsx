import React from 'react';
import './Header.css'
import logo from '../../images/logo.png'
function Header(){
    return(
        <header className='header'>
         <img className='logo' src={logo}/>
            <nav className='nav'>
                <a className='nav_element'>О нас</a>
                <a className='nav_element'>Чат-бот Айзек</a>
                <a className='nav_element'>Контакты</a>
            </nav>
        </header>
    );
};

export default Header;