import { Link, useLocation } from 'react-router-dom';
import cls from './Header.module.scss';

const Header = () => {
    const location = useLocation();

    const links = [
        { label: 'Main page', path: '/' },
        { label: 'About', path: '/about' },
        { label: 'Contacts', path: '/contacts' },
    ];

    return (
        <header className={cls.header}>
            <div className={cls.container}>
                <div className={cls.logo}>
                    Tic-Tac-Toe
                </div>
                <nav className={cls.nav}>
                    <ul className={cls.list}>
                        {links.map((link) => (
                            <li key={link.path} className={cls.item}>
                                <Link
                                    to={link.path}
                                    className={`${cls.link} ${location.pathname === link.path ? cls.active : ''}`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
