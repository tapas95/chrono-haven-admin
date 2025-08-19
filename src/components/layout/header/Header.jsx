import { Menu, MenuButton, MenuItems, MenuItem, MenuSeparator } from "@headlessui/react";
import ThemeModeToggle from "../../ui/ThemeModeToggle";
import FullscreenToggle from "../../ui/FullscreenToggle";
import { IoIosNotificationsOutline } from "react-icons/io";
import { IoSearchOutline, IoSettingsOutline, IoPower } from "react-icons/io5";
import { HiOutlineUserCircle } from "react-icons/hi2";
import { IoIosArrowDown } from "react-icons/io";
import { Link } from "react-router-dom";
import Button from "../../ui/Button";

const Header = () => {
    return(
        <header id="header" className="bg-white dark:bg-gray-950 dark:text-gray-400 py-4 border-b dark:border-gray-900 fixed top-0 right-0 left-0 z-50">
            <div className="container mx-auto">
                <ul className="flex justify-end gap-6">
                    <li className="cursor-pointer">
                        <IoSearchOutline size={ 24 } />
                    </li>
                    <li>
                        <ThemeModeToggle />
                    </li>
                    <li className="cursor-pointer">
                        <IoIosNotificationsOutline size={ 24 } />
                    </li>
                    <li>
                        <FullscreenToggle />
                    </li>
                    <li className="flex items-center gap-2 cursor-pointer">
                        <Menu>
                            <MenuButton className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:!text-primary ease-in-out duration-300">
                                <HiOutlineUserCircle size={ 24 } className="block" />
                                <span className="block text-sm font-medium">Hi, Test</span>
                                <IoIosArrowDown className="block" />
                            </MenuButton>
                            <MenuItems anchor="bottom end" transition className="w-48 p-4 bg-white dark:bg-gray-950 text-sm font-medium dark:text-white mt-4 border-t-[3px] border-primary rounded-lg shadow-lg z-50">
                                <MenuItem>
                                    <Link className="flex gap-2 items-center hover:text-primary ease-in-out duration-300">
                                        <HiOutlineUserCircle size={ 18 } className="block" />
                                        <span className="block">My Account</span>
                                    </Link>
                                </MenuItem>
                                <MenuSeparator className="my-3 h-px bg-gray-200 dark:bg-gray-700" />
                                <MenuItem>
                                    <Link className="flex gap-2 items-center hover:text-primary ease-in-out duration-300">
                                        <IoSettingsOutline size={ 18 } />
                                        <span className="block">Settings</span>
                                    </Link>
                                </MenuItem>
                                <MenuSeparator className="my-3 h-px bg-gray-200 dark:bg-gray-700" />
                                <MenuItem>
                                    <Button className="flex gap-2 items-center justify-center w-full bg-red-700 border-red-700 hover:text-red-700 !p-2">
                                        <IoPower size={ 18 } />
                                        <span className="block">Log Out</span>
                                    </Button>
                                </MenuItem>
                            </MenuItems>
                        </Menu>
                    </li>
                </ul>
            </div>
        </header>
    )
}
export default Header;