'use client'
import React from 'react';
import MenuFlottant from './component/menuFlottant';
import MenuComponent from './component/menuComponent';
import { useState } from "react";

const BottomMenu = () => {
    const [showMenu, setShowMenu]=useState(false)
    const onToggleMenu=()=> setShowMenu(false)
    return (
        <div>
            <MenuFlottant onClick={()=> setShowMenu(true)}/>
            <MenuComponent showMenu={showMenu} toggleMenu={onToggleMenu}/>
        </div>
    );
}

export default BottomMenu;
