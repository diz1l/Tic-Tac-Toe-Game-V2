import cls from './AboutPage.module.scss';

export function AboutPage() {
    return (
        <div className={cls.page}>
            <div className={cls.container}>
                <h1 className={cls.title}>About This Project</h1>

                <section className={cls.section}>
                    <h2 className={cls.subtitle}>Technologies Used</h2>
                    <ul className={cls.techList}>
                        <li className={cls.techItem}>
                            <strong>React 19</strong> - UI library for building user interfaces
                        </li>
                        <li className={cls.techItem}>
                            <strong>TypeScript 5.9</strong> - Type-safe JavaScript
                        </li>
                        <li className={cls.techItem}>
                            <strong>Zustand 5</strong> - Lightweight state management
                        </li>
                        <li className={cls.techItem}>
                            <strong>Vite 7</strong> - Fast build tool and dev server
                        </li>
                        <li className={cls.techItem}>
                            <strong>SCSS</strong> - CSS preprocessor with modules
                        </li>
                        <li className={cls.techItem}>
                            <strong>Feature-Sliced Design</strong> - Architectural methodology
                        </li>
                    </ul>
                </section>

                <section className={cls.section}>
                    <h2 className={cls.subtitle}>Architecture</h2>
                    <p className={cls.text}>
                        This project follows Feature-Sliced Design (FSD) architecture,
                        which provides a clear separation of concerns and makes the
                        codebase scalable and maintainable.
                    </p>
                </section>

                <div className={cls.notice}>
                    <p className={cls.noticeText}>
                        ⚠️ Note: This project is still under development and not fully completed.
                    </p>
                </div>
            </div>
        </div>
    );
}

